import type {
  JsonValue,
  ViewSettingsDefinition,
  ViewSettingsFieldDefinition,
  ViewSettingsItem,
  ViewSettingsLayoutOverrideShape,
  ViewSettingsSchema,
  ViewSettingsSection,
} from '../../collection-toolbar/view-settings/lib/view-settings-schema'
import { defineViewSettings } from '../../collection-toolbar/view-settings/lib/view-settings-schema'
import type {
  CollectionViewDensity,
  CollectionViewFilterValue,
  CollectionViewInput,
  CollectionViewLayoutsInput,
  CollectionViewTexts,
  CollectionViewTextsOf,
} from '../types/definition'
import type { CollectionViewState } from '../types/state'
import { initialCollectionViewState } from './initial-collection-view-state'
import { collectionViewOptionLabel } from './option-label'

export const collectionViewSettingsIds = {
  columns: 'columns',
  density: 'density',
  groupBy: 'groupBy',
  sort: 'sort',
  sortDirection: 'sortDirection',
  subRecords: 'subRecords',
  filterPrefix: 'filter:',
} as const

type Layout = keyof CollectionViewLayoutsInput

const drawnLayouts: Readonly<
  Record<
    Layout,
    {
      readonly icon: string
      readonly groups: boolean
      readonly density: boolean
      readonly subRecords: boolean
    }
  >
> = {
  calendar: {
    density: false,
    groups: false,
    icon: 'calendar',
    subRecords: false,
  },
  datagrid: { density: true, groups: true, icon: 'grid', subRecords: true },
  datatable: { density: true, groups: true, icon: 'table', subRecords: true },
  gallery: {
    density: false,
    groups: false,
    icon: 'gallery',
    subRecords: false,
  },
  kanban: { density: false, groups: true, icon: 'kanban', subRecords: false },
  list: { density: false, groups: true, icon: 'list', subRecords: false },
}

export const collectionViewDensities: readonly CollectionViewDensity[] = [
  'compact',
  'medium',
  'comfortable',
]

export function collectionViewLayoutModes(
  definition: CollectionViewInput,
): readonly Layout[] {
  const declared = Object.keys(definition.layouts) as Layout[]
  return declared.length > 1 ? declared : []
}

export function withLayoutModes(
  modes: readonly Layout[],
  layout: Layout,
  value: Record<string, JsonValue>,
): Record<string, JsonValue> {
  if (modes.length === 0) return value
  return {
    mode: modes.includes(layout) ? layout : (modes[0] as Layout),
    layouts: Object.fromEntries(modes.map((mode) => [mode, value])),
  }
}

function filterValueList(
  value: CollectionViewFilterValue | undefined,
): readonly string[] {
  if (value === undefined) return []
  return typeof value === 'string' ? [value] : value
}

function singleFilterValue(
  value: CollectionViewFilterValue | undefined,
): string | null {
  return filterValueList(value)[0] ?? null
}

function sortItemsOf(
  definition: CollectionViewInput,
  texts: CollectionViewTexts,
): ViewSettingsItem[] {
  const sorts = definition.sorts ?? []
  if (sorts.length === 0) return []
  return [
    {
      kind: 'single',
      id: collectionViewSettingsIds.sort,
      label: texts.sortBy,
      options: sorts.map((id) => ({
        value: id,
        label: definition.labels.sorts?.[id] ?? id,
      })),
    },
    {
      kind: 'toggle',
      id: collectionViewSettingsIds.sortDirection,
      label: texts.sortDescending,
    },
  ]
}

function groupItemOf(
  definition: CollectionViewInput,
  texts: CollectionViewTexts,
): ViewSettingsItem | null {
  const groupIds = Object.keys(definition.groupings ?? {})
  if (groupIds.length === 0) return null
  return {
    kind: 'single',
    id: collectionViewSettingsIds.groupBy,
    label: texts.groupBy,
    allLabel: texts.noGrouping,
    options: groupIds.map((id) => ({
      value: id,
      label: definition.labels.groupings?.[id] ?? id,
    })),
  }
}

function densityItemOf(
  definition: CollectionViewInput,
  texts: CollectionViewTexts,
): ViewSettingsItem | null {
  if (!definition.density) return null
  return {
    kind: 'single',
    id: collectionViewSettingsIds.density,
    label: texts.density,
    options: collectionViewDensities.map((density) => ({
      value: density,
      label: texts.densities[density],
    })),
  }
}

function subRecordsItemOf(
  definition: CollectionViewInput,
  texts: CollectionViewTexts,
): ViewSettingsItem | null {
  if (!definition.record.subRecords?.hideable) return null
  return {
    kind: 'toggle',
    id: collectionViewSettingsIds.subRecords,
    label: texts.showSubRecords,
  }
}

function filterItemsOf(
  definition: CollectionViewInput,
  texts: CollectionViewTexts,
): ViewSettingsItem[] {
  return Object.entries(definition.filters ?? {}).map(([id, filter]) => {
    const base = {
      id: `${collectionViewSettingsIds.filterPrefix}${id}`,
      label: definition.labels.filters?.[id] ?? id,
      icon: filter.icon,
      countsAsFilter: true,
    }
    const anyValue = definition.labels.anyValue?.[id]
    const item: ViewSettingsItem = filter.multiple
      ? { ...base, kind: 'multi', ...(anyValue && { allLabel: anyValue }) }
      : { ...base, kind: 'single', allLabel: anyValue ?? texts.anyValue }
    const options = filter.options
    if (typeof options === 'string' || 'by' in options) return item
    return {
      ...item,
      options: options.map((optionId) => ({
        value: optionId,
        label: collectionViewOptionLabel(
          definition,
          id,
          optionId,
          undefined,
          'filter',
        ),
      })),
    }
  })
}

function hideableFieldsOf(
  definition: CollectionViewInput,
): ViewSettingsFieldDefinition[] {
  return definition.columns
    .filter((column) => column.hideable)
    .map((column) => ({
      id: column.id,
      label: definition.labels.columns[column.id] ?? column.id,
      icon: column.icon,
    }))
}

function defaultsOf(
  definition: CollectionViewInput,
  initial: CollectionViewState,
  fieldIds: readonly string[],
): Record<string, JsonValue> {
  const defaults: Record<string, JsonValue> = {}
  const sorts = definition.sorts ?? []
  if (sorts.length > 0) {
    defaults[collectionViewSettingsIds.sort] = initial.sort?.id ?? sorts[0]
    defaults[collectionViewSettingsIds.sortDirection] =
      initial.sort?.direction === 'desc'
  }
  if (Object.keys(definition.groupings ?? {}).length > 0) {
    defaults[collectionViewSettingsIds.groupBy] = initial.groupBy
  }
  if (definition.density) {
    defaults[collectionViewSettingsIds.density] = initial.density
  }
  if (definition.record.subRecords?.hideable) {
    defaults[collectionViewSettingsIds.subRecords] = initial.showSubRecords
  }
  for (const [id, filter] of Object.entries(definition.filters ?? {})) {
    defaults[`${collectionViewSettingsIds.filterPrefix}${id}`] = filter.multiple
      ? [...filterValueList(initial.filters[id])]
      : singleFilterValue(initial.filters[id])
  }
  if (fieldIds.length > 0) {
    defaults[collectionViewSettingsIds.columns] = initial.visibleColumns.filter(
      (id) => fieldIds.includes(id),
    )
  }
  return defaults
}

export function resolveCollectionViewSettings<
  const D extends CollectionViewInput,
>(
  definition: D,
  texts: CollectionViewTextsOf<D>,
): ViewSettingsSchema<ViewSettingsDefinition> | null {
  const input: CollectionViewInput = definition
  const resolved: CollectionViewTexts = texts

  const display = [
    ...sortItemsOf(input, resolved),
    groupItemOf(input, resolved),
    densityItemOf(input, resolved),
    subRecordsItemOf(input, resolved),
  ].filter((item): item is ViewSettingsItem => item !== null)
  const filters = filterItemsOf(input, resolved)
  const fields = hideableFieldsOf(input)
  const modes = collectionViewLayoutModes(input)
  if (
    modes.length === 0 &&
    display.length === 0 &&
    filters.length === 0 &&
    fields.length === 0
  ) {
    return null
  }

  const sections: ViewSettingsSection[] = []
  if (display.length > 0) {
    sections.push({
      id: 'display',
      label: resolved.organizeBy,
      items: display,
    })
  }
  if (filters.length > 0) {
    sections.push({ id: 'filters', label: resolved.filters, items: filters })
  }

  const drawsItem = (layout: Layout, id: string) =>
    (id !== collectionViewSettingsIds.groupBy || drawnLayouts[layout].groups) &&
    (id !== collectionViewSettingsIds.density ||
      drawnLayouts[layout].density) &&
    (id !== collectionViewSettingsIds.subRecords ||
      drawnLayouts[layout].subRecords)
  const overrides: ViewSettingsLayoutOverrideShape[] = modes.flatMap(
    (layout) => {
      const hidden = display.filter((item) => !drawsItem(layout, item.id))
      return hidden.length === 0
        ? []
        : [
            {
              layout,
              items: Object.fromEntries(
                hidden.map((item) => [item.id, { hidden: true }]),
              ),
            },
          ]
    },
  )
  const initial = initialCollectionViewState(
    input,
  ) as unknown as CollectionViewState
  const schema: ViewSettingsDefinition & {
    readonly defaults: Record<string, JsonValue>
  } = {
    version: 1,
    modes:
      modes.length === 0
        ? undefined
        : modes.map((layout) => ({
            value: layout,
            label: resolved.layouts[layout],
            icon: drawnLayouts[layout].icon,
          })),
    layouts: overrides.length === 0 ? undefined : overrides,
    sections,
    fields:
      fields.length > 0
        ? {
            id: collectionViewSettingsIds.columns,
            label: resolved.visibleColumns,
            fields,
            showAllLabel: resolved.showAllColumns,
          }
        : undefined,
    labels: {
      trigger: resolved.display,
      clearFilters: resolved.clearFilters,
      reset: resolved.reset,
      savePreference: resolved.savePreference,
    },
    defaults: withLayoutModes(
      modes,
      initial.layout,
      defaultsOf(
        input,
        initial,
        fields.map((field) => field.id),
      ),
    ),
  }
  return defineViewSettings<ViewSettingsDefinition>(schema as never)
}
