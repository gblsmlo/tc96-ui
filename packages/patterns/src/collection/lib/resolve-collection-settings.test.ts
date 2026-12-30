import { describe, expect, test } from 'bun:test'

import {
  resolveViewSettingsLayout,
  type ViewSettingsItem,
} from '../../collection-toolbar/view-settings/lib/view-settings-schema'
import type { CollectionDefinition, CollectionType } from '../types/definition'
import { initialCollectionState } from './initial-collection-state'
import {
  collectionSettingsIds,
  resolveCollectionSettings,
} from './resolve-collection-settings'
import { resolveCollectionTexts } from './resolve-collection-texts'
import { collectionSettingsValue } from './view-settings-bridge'
import { testVocabulary } from '../../locale/test/vocabulary'
import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'

interface Request {
  readonly id: string
  readonly title: string
}

const record = {
  type: {} as CollectionType<Request>,
  key: 'id',
  label: 'title',
} as const

const full = {
  key: 'requests',
  record,
  layouts: { datatable: true },
  columns: [
    { id: 'title' },
    { id: 'owner', hideable: true },
    { id: 'amount', hideable: true },
  ],
  sorts: ['newest', 'oldest'],
  filters: {
    status: { options: ['open', 'closed'] },
    tag: { multiple: true, options: ['ui', 'api'] },
    label: { options: 'labelsCatalog' },
  },
  groupings: {
    owner: { field: 'owner', options: 'people' },
  },
  savePreference: true,
  defaults: {
    sort: { id: 'newest', direction: 'desc' },
    visibleColumns: ['title', 'owner'],
  },
  labels: {
    columns: { title: 'Title', owner: 'Owner', amount: 'Amount' },
    sorts: { newest: 'Newest', oldest: 'Oldest' },
    filters: { status: 'Status', tag: 'Tag', label: 'Label' },
    options: { status: { open: 'Open now' } },
    groupings: { owner: 'Owner' },
  },
} as const satisfies CollectionDefinition

const sortsOnly = {
  key: 'requests',
  record,
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  sorts: ['newest'],
  labels: { columns: { title: 'Title' }, sorts: { newest: 'Newest' } },
} as const satisfies CollectionDefinition

const nothing = {
  key: 'requests',
  record,
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  labels: { columns: { title: 'Title' } },
} as const satisfies CollectionDefinition

const layered = {
  ...full,
  layouts: {
    datatable: true,
    list: true,
    gallery: true,
    kanban: { groupBy: 'owner' },
    calendar: true,
  },
} as const satisfies CollectionDefinition

type Wide = typeof full

function schemaOf(
  definition: CollectionDefinition,
  vocabulary = testVocabulary,
) {
  const wide = definition as Wide
  const texts = resolveCollectionTexts(wide, vocabulary)
  const schema = resolveCollectionSettings(wide, texts)
  if (!schema) throw new Error('no settings schema')
  return schema
}

function itemsOf(
  definition: CollectionDefinition,
): readonly ViewSettingsItem[] {
  return schemaOf(definition).sections.flatMap((section) => section.items)
}

function itemOf(definition: CollectionDefinition, id: string) {
  return itemsOf(definition).find((item) => item.id === id)
}

function optionsOf(item: ViewSettingsItem | undefined) {
  return item && item.kind !== 'toggle' ? item.options : undefined
}

describe('collectionSettingsIds', () => {
  test('reserves the ids the bridge reads', () => {
    expect(collectionSettingsIds.sort).toBe('sort')
    expect(collectionSettingsIds.sortDirection).toBe('sortDirection')
    expect(collectionSettingsIds.groupBy).toBe('groupBy')
    expect(collectionSettingsIds.columns).toBe('columns')
    expect(collectionSettingsIds.density).toBe('density')
    expect(collectionSettingsIds.subRecords).toBe('subRecords')
    expect(collectionSettingsIds.filterPrefix).toBe('filter:')
  })
})

describe('resolveCollectionSettings: items', () => {
  test('has one item per sort, grouping and filter the definition declares', () => {
    expect(
      itemsOf(full)
        .map((item) => item.id)
        .sort(),
    ).toEqual([
      'filter:label',
      'filter:status',
      'filter:tag',
      'groupBy',
      'sort',
      'sortDirection',
    ])
  })

  test('prefixes each filter id so it never collides with sort, groupBy or columns', () => {
    const colliding = {
      ...full,
      filters: { sort: { options: ['a'] }, columns: { options: ['b'] } },
      labels: {
        ...full.labels,
        filters: { sort: 'Sort', columns: 'Columns' },
        options: {},
      },
    } as const satisfies CollectionDefinition
    const ids = itemsOf(colliding).map((item) => item.id)
    expect(ids).toContain('filter:sort')
    expect(ids).toContain('filter:columns')
    expect(ids.filter((id) => id === 'sort')).toHaveLength(1)
  })

  test('offers the sorts, labelled, under the sort item', () => {
    const sort = itemOf(full, 'sort')
    expect(sort?.label).toBe(
      resolveCollectionTexts(full, testVocabulary).sortBy,
    )
    expect(optionsOf(sort)?.map((o) => [o.value, o.label])).toEqual([
      ['newest', 'Newest'],
      ['oldest', 'Oldest'],
    ])
  })

  test('offers the groupings under the groupBy item with the no-grouping choice', () => {
    const groupBy = itemOf(full, 'groupBy')
    const texts = resolveCollectionTexts(full, testVocabulary)
    expect(groupBy?.label).toBe(texts.groupBy)
    expect(groupBy && groupBy.kind !== 'toggle' && groupBy.allLabel).toBe(
      texts.noGrouping,
    )
  })

  test('makes a multiple filter a multi item and the others single items', () => {
    expect(itemOf(full, 'filter:tag')?.kind).toBe('multi')
    expect(itemOf(full, 'filter:status')?.kind).toBe('single')
  })

  test('gives a single filter item the any-value choice and a null default', () => {
    for (const vocabulary of [testVocabulary, enVocabularyLabels]) {
      const texts = resolveCollectionTexts(full, vocabulary)
      const schema = schemaOf(full, vocabulary)
      const status = schema.sections
        .flatMap((section) => section.items)
        .find((item) => item.id === 'filter:status')
      expect(status && status.kind !== 'toggle' && status.allLabel).toBe(
        texts.anyValue,
      )
      expect(schema.defaults['filter:status']).toBeNull()
    }
  })

  test('names the any-value choice per filter and falls back to texts.anyValue', () => {
    const named = {
      ...full,
      filters: { ...full.filters, kind: { options: ['bug', 'task'] } },
      labels: {
        ...full.labels,
        filters: { ...full.labels.filters, kind: 'Kind' },
        anyValue: { status: 'Every status' },
      },
    } as const satisfies CollectionDefinition
    const texts = resolveCollectionTexts(named, testVocabulary)
    const allLabelOf = (id: string) => {
      const item = itemOf(named, id)
      return item && item.kind !== 'toggle' ? item.allLabel : undefined
    }
    expect(allLabelOf('filter:status')).toBe('Every status')
    expect(allLabelOf('filter:kind')).toBe(texts.anyValue)
  })

  test('gives a multiple filter the any-value choice only when labels.anyValue names it', () => {
    const named = {
      ...full,
      labels: { ...full.labels, anyValue: { tag: 'Every tag' } },
    } as const satisfies CollectionDefinition
    const allLabelOf = (definition: CollectionDefinition) => {
      const item = itemOf(definition, 'filter:tag')
      return item && item.kind !== 'toggle' ? item.allLabel : undefined
    }
    expect(allLabelOf(named)).toBe('Every tag')
    expect(allLabelOf(full)).toBeUndefined()
  })

  test('labels a filter item with the filter label', () => {
    expect(itemOf(full, 'filter:status')?.label).toBe('Status')
    expect(itemOf(full, 'filter:tag')?.label).toBe('Tag')
  })

  test('offers a literal option list with the option labels, then the option id', () => {
    expect(
      optionsOf(itemOf(full, 'filter:status'))?.map((o) => [o.value, o.label]),
    ).toEqual([
      ['open', 'Open now'],
      ['closed', 'closed'],
    ])
  })

  test('leaves the options of a catalog filter to the runtime', () => {
    expect(optionsOf(itemOf(full, 'filter:label'))).toBeUndefined()
  })

  test('has no groupBy or filter item when the definition declares none', () => {
    expect(itemsOf(sortsOnly).map((item) => item.id)).toEqual([
      'sort',
      'sortDirection',
    ])
  })

  test('offers a descending toggle right after the sort item', () => {
    const ids = itemsOf(full).map((item) => item.id)
    const direction = itemOf(full, 'sortDirection')
    expect(direction?.kind).toBe('toggle')
    expect(direction?.label).toBe(
      resolveCollectionTexts(full, testVocabulary).sortDescending,
    )
    expect(ids.indexOf('sortDirection')).toBe(ids.indexOf('sort') + 1)
    expect(schemaOf(full).defaults.sortDirection).toBe(true)
    expect(schemaOf(sortsOnly).defaults.sortDirection).toBe(false)
  })
})

describe('resolveCollectionSettings: columns and texts', () => {
  test('lists only the hideable columns in the columns group, in order', () => {
    const fields = schemaOf(full).fields
    expect(fields?.id).toBe('columns')
    expect(fields?.fields.map((f) => [f.id, f.label])).toEqual([
      ['owner', 'Owner'],
      ['amount', 'Amount'],
    ])
  })

  test('has no columns group when no column is hideable', () => {
    expect(schemaOf(sortsOnly).fields).toBeUndefined()
  })

  test('takes the group, show-all and menu texts from the resolved texts', () => {
    for (const vocabulary of [testVocabulary, enVocabularyLabels]) {
      const texts = resolveCollectionTexts(full, vocabulary)
      const schema = schemaOf(full, vocabulary)
      expect(schema.fields?.label).toBe(texts.visibleColumns)
      expect(schema.fields?.showAllLabel).toBe(texts.showAllColumns)
      expect(schema.labels?.trigger).toBe(texts.display)
      expect(schema.sections.map((section) => section.label)).toEqual([
        texts.organizeBy,
        texts.filters,
      ])
      expect(texts.organizeBy).not.toBe(texts.display)
      expect(schema.labels?.clearFilters).toBe(texts.clearFilters)
      expect(schema.labels?.reset).toBe(texts.reset)
      expect(schema.labels?.savePreference).toBe(texts.savePreference)
    }
  })

  test('takes the texts from a definition override', () => {
    const custom = {
      ...full,
      texts: { visibleColumns: 'Campos', sortBy: 'Ordem' },
    } as const satisfies CollectionDefinition
    expect(schemaOf(custom).fields?.label).toBe('Campos')
    expect(itemOf(custom, 'sort')?.label).toBe('Ordem')
  })

  test('starts every item at the value of the initial state', () => {
    for (const definition of [full, sortsOnly, layered]) {
      expect<unknown>(schemaOf(definition).defaults).toEqual(
        collectionSettingsValue(
          definition as Wide,
          initialCollectionState(definition as Wide),
        ),
      )
    }
  })
})

describe('resolveCollectionSettings: nothing to adjust', () => {
  test('gives no schema when there is no sort, grouping, filter or hideable column', () => {
    const texts = resolveCollectionTexts(nothing, testVocabulary)
    expect(resolveCollectionSettings(nothing, texts)).toBeNull()
  })
})

describe('resolveCollectionSettings: layout tabs', () => {
  test('offers one tab per declared layout it draws, labelled, starting at the initial layout', () => {
    const schema = schemaOf(layered, enVocabularyLabels)
    expect(schema.modes?.map(({ label, value }) => [value, label])).toEqual([
      ['datatable', 'Table'],
      ['list', 'List'],
      ['gallery', 'Gallery'],
      ['kanban', 'Kanban'],
      ['calendar', 'Calendar'],
    ])
    expect((schema.defaults as { mode?: string }).mode).toBe('datatable')
  })

  test('offers no tab for a single layout', () => {
    expect(schemaOf(full).modes).toBeUndefined()
  })

  test('hides the grouping in the layouts that draw no groups', () => {
    const schema = schemaOf(layered)
    const idsIn = (
      mode: 'calendar' | 'datatable' | 'gallery' | 'kanban' | 'list',
    ) =>
      resolveViewSettingsLayout(schema, mode as never).sections.flatMap(
        (section) => section.items.map((item) => item.id),
      )
    expect(idsIn('datatable')).toContain('groupBy')
    expect(idsIn('list')).toContain('groupBy')
    expect(idsIn('kanban')).toContain('groupBy')
    expect(idsIn('gallery')).not.toContain('groupBy')
    expect(idsIn('gallery')).toContain('sort')
    expect(idsIn('calendar')).not.toContain('groupBy')
  })

  test('hides the sort in the calendar, which places records by time', () => {
    const idsIn = (mode: 'calendar' | 'list') =>
      resolveViewSettingsLayout(
        schemaOf(layered),
        mode as never,
      ).sections.flatMap((section) => section.items.map((item) => item.id))
    expect(idsIn('list')).toContain('sort')
    expect(idsIn('calendar')).not.toContain('sort')
    expect(idsIn('calendar')).not.toContain('sortDirection')
  })

  test('offers in the kanban every declared grouping, movable or not', () => {
    const board = {
      ...layered,
      groupings: {
        owner: { field: 'owner', options: 'people' },
        stage: { field: 'stage', movable: true, options: ['new', 'won'] },
        team: { field: 'team', options: ['a', 'b'] },
      },
      labels: {
        ...layered.labels,
        groupings: { owner: 'Owner', stage: 'Stage', team: 'Team' },
      },
    } as const satisfies CollectionDefinition
    const groupingsIn = (
      definition: CollectionDefinition,
      mode?: 'kanban' | 'list',
    ) =>
      optionsOf(
        resolveViewSettingsLayout(schemaOf(definition), mode as never)
          .sections.flatMap((section) => section.items)
          .find((item) => item.id === 'groupBy'),
      )?.map((option) => option.value)
    expect(groupingsIn(board, 'kanban')).toEqual(['owner', 'stage', 'team'])
    expect(groupingsIn(board, 'list')).toEqual(['owner', 'stage', 'team'])
    const kanbanOnly = {
      ...board,
      layouts: { kanban: { groupBy: 'owner' } },
    } as const satisfies CollectionDefinition
    expect(groupingsIn(kanbanOnly)).toEqual(['owner', 'stage', 'team'])
  })

  test('gives a schema for the layout tabs alone', () => {
    const tabsOnly = {
      ...nothing,
      layouts: { datatable: true, gallery: true },
    } as const satisfies CollectionDefinition
    expect(schemaOf(tabsOnly).modes).toHaveLength(2)
  })
})

describe('resolveCollectionSettings: density and the data grid', () => {
  const dense = {
    ...layered,
    layouts: { ...layered.layouts, datagrid: true },
    density: true,
    defaults: { ...full.defaults, density: 'compact' },
  } as const satisfies CollectionDefinition
  const idsIn = (mode: string) =>
    resolveViewSettingsLayout(schemaOf(dense), mode as never).sections.flatMap(
      (section) => section.items.map((item) => item.id),
    )

  test('offers the three densities, labelled, after the grouping', () => {
    const items = itemsOf(dense).map((item) => item.id)
    expect(items.indexOf('density')).toBe(items.indexOf('groupBy') + 1)
    expect(optionsOf(itemOf(dense, 'density'))).toEqual([
      { value: 'compact', label: '[Compact]' },
      { value: 'medium', label: '[Default]' },
      { value: 'comfortable', label: '[Comfortable]' },
    ])
    expect(itemOf(dense, 'density')).toMatchObject({
      kind: 'single',
      label: 'Altura das linhas',
    })
  })

  test('starts at the density of the initial state', () => {
    expect(schemaOf(dense).defaults).toMatchObject({
      layouts: { datatable: { density: 'compact' } },
    })
  })

  test('offers no density without density: true', () => {
    expect(itemOf(layered, 'density')).toBeUndefined()
  })

  test('shows the density only in the layouts that draw rows of a table', () => {
    expect(idsIn('datatable')).toContain('density')
    expect(idsIn('datagrid')).toContain('density')
    for (const mode of ['list', 'gallery', 'kanban', 'calendar']) {
      expect(idsIn(mode)).not.toContain('density')
    }
    expect(idsIn('datagrid')).toContain('groupBy')
  })

  test('offers the data grid as a tab with its name and icon', () => {
    expect(
      schemaOf(dense, enVocabularyLabels).modes?.find(
        (mode) => mode.value === 'datagrid',
      ),
    ).toEqual({ icon: 'grid', label: 'Data grid', value: 'datagrid' })
  })
})

describe('resolveCollectionSettings: sub-records', () => {
  const tree = {
    ...layered,
    layouts: { ...layered.layouts, datagrid: true },
    record: { ...record, subRecords: { field: 'children', hideable: true } },
    defaults: { ...full.defaults, showSubRecords: false },
  } as const satisfies CollectionDefinition
  const idsIn = (mode: string) =>
    resolveViewSettingsLayout(schemaOf(tree), mode as never).sections.flatMap(
      (section) => section.items.map((item) => item.id),
    )

  test('offers one labelled toggle when the sub-records are hideable', () => {
    expect(itemOf(tree, 'subRecords')).toEqual({
      kind: 'toggle',
      id: 'subRecords',
      label: '[Show sub-records]',
    })
  })

  test('starts at the showSubRecords of the initial state', () => {
    expect(schemaOf(tree).defaults).toMatchObject({
      layouts: { datatable: { subRecords: false } },
    })
  })

  test('offers no toggle when the sub-records are not hideable', () => {
    const fixed = {
      ...tree,
      record: { ...record, subRecords: { field: 'children' } },
    } as const satisfies CollectionDefinition
    expect(itemOf(fixed, 'subRecords')).toBeUndefined()
  })

  test('shows the toggle only in the layouts that draw the tree', () => {
    expect(idsIn('datatable')).toContain('subRecords')
    expect(idsIn('datagrid')).toContain('subRecords')
    expect(idsIn('list')).toContain('subRecords')
    expect(idsIn('kanban')).toContain('subRecords')
    for (const mode of ['gallery', 'calendar']) {
      expect(idsIn(mode)).not.toContain('subRecords')
    }
  })
})

describe('resolveCollectionSettings: sort direction', () => {
  const namedOrders = {
    ...full,
    sortDirection: false,
  } as const satisfies CollectionDefinition

  test('hides the descending toggle when the definition says false', () => {
    const ids = itemsOf(namedOrders).map((item) => item.id)
    expect(ids).toContain('sort')
    expect(ids).not.toContain('sortDirection')
    expect(schemaOf(namedOrders).defaults).not.toHaveProperty('sortDirection')
  })

  test('keeps the toggle by default', () => {
    expect(itemOf(full, 'sortDirection')?.kind).toBe('toggle')
  })

  test('leaves the direction out of the value of the menu', () => {
    const state = initialCollectionState(namedOrders)
    expect(collectionSettingsValue(namedOrders, state)).not.toHaveProperty(
      'sortDirection',
    )
    expect(collectionSettingsValue(namedOrders, state)).toHaveProperty('sort')
  })
})

describe('resolveCollectionSettings: group layouts', () => {
  const idsIn = (
    definition: CollectionDefinition,
    mode: 'datatable' | 'kanban' | 'list',
  ) =>
    resolveViewSettingsLayout(
      schemaOf(definition),
      mode as never,
    ).sections.flatMap((section) => section.items.map((item) => item.id))

  test('offers the group-by menu only on the layouts the definition lists', () => {
    const onlyBoards = {
      ...layered,
      groupLayouts: ['list', 'kanban'],
    } as const satisfies CollectionDefinition
    expect(idsIn(onlyBoards, 'datatable')).not.toContain('groupBy')
    expect(idsIn(onlyBoards, 'list')).toContain('groupBy')
    expect(idsIn(onlyBoards, 'kanban')).toContain('groupBy')
  })

  test('offers the filters only on the layouts the definition lists', () => {
    const sectionsIn = (definition: CollectionDefinition, mode: string) =>
      resolveViewSettingsLayout(
        schemaOf(definition),
        mode as never,
      ).sections.map((section) => section.id)
    const onlyTables = {
      ...layered,
      filterLayouts: ['datatable', 'list'],
    } as const satisfies CollectionDefinition
    expect(sectionsIn(onlyTables, 'datatable')).toContain('filters')
    expect(sectionsIn(onlyTables, 'list')).toContain('filters')
    expect(sectionsIn(onlyTables, 'calendar')).not.toContain('filters')
    expect(sectionsIn(layered, 'calendar')).toContain('filters')
  })

  test('offers it on every drawing layout by default', () => {
    expect(idsIn(layered, 'datatable')).toContain('groupBy')
  })

  test('has no group-by item when the only layout does not group', () => {
    const table = {
      ...full,
      groupLayouts: ['list'],
    } as const satisfies CollectionDefinition
    expect(itemOf(table, 'groupBy')).toBeUndefined()
    expect(schemaOf(table).defaults).not.toHaveProperty('groupBy')
    expect(
      collectionSettingsValue(table, initialCollectionState(table)),
    ).not.toHaveProperty('groupBy')
  })
})
