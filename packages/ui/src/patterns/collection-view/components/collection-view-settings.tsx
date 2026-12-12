'use client'

import { useMemo } from 'react'
import type {
  ViewSettingsSchema,
  ViewSettingsSchemaOption,
  ViewSettingsValue,
} from '../../collection-toolbar/view-settings/components'
import { ViewSettingsMenu } from '../../collection-toolbar/view-settings/components'
import type { ViewSettingsIconMap } from '../../collection-toolbar/view-settings/components/view-settings-icons'
import { filterOptionIds } from '../lib/filter-option-ids'
import { initialCollectionViewState } from '../lib/initial-collection-view-state'
import { collectionViewOptionLabel } from '../lib/option-label'
import { collectionViewSettingsIds } from '../lib/resolve-collection-view-settings'
import { formatCollectionViewText } from '../lib/resolve-collection-view-texts'
import {
  changeFromViewSettings,
  collectionViewSettingsValue,
} from '../lib/view-settings-bridge'
import type {
  CollectionViewInput,
  CollectionViewTexts,
  CollectionViewTextsOf,
} from '../types/definition'
import type {
  CollectionViewCatalogOption,
  CollectionViewCatalogsOf,
  CollectionViewIcon,
} from '../types/parts'
import type {
  CollectionViewAction,
  CollectionViewChangeOf,
  CollectionViewState,
  CollectionViewStateOf,
} from '../types/state'

type SettingsSchema = ViewSettingsSchema
type SettingsValue = ViewSettingsValue<SettingsSchema>
type RuntimeOptions = Record<string, readonly ViewSettingsSchemaOption[]>
type CatalogMap = Readonly<
  Record<string, readonly CollectionViewCatalogOption[] | undefined>
>

export interface CollectionViewSettingsProps<D extends CollectionViewInput> {
  definition: D
  schema: SettingsSchema
  state: CollectionViewStateOf<D>
  texts: CollectionViewTextsOf<D>
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  catalogs: CollectionViewCatalogsOf<D> | undefined
  savePreference: boolean
  onChange: (change: CollectionViewChangeOf<D>) => void
  onAction: (action: CollectionViewAction<D>) => void
}

function runtimeFilterOptions<D extends CollectionViewInput>(
  definition: D,
  state: CollectionViewState,
  catalogs: CollectionViewCatalogsOf<D> | undefined,
): RuntimeOptions {
  const options: RuntimeOptions = {}
  for (const [filterId, filter] of Object.entries(definition.filters ?? {})) {
    const declared = filter.options
    const literal = Array.isArray(declared)
    if (literal) continue
    const ids = filterOptionIds(definition, state, filterId, catalogs) ?? []
    const catalog =
      typeof declared === 'string'
        ? (catalogs as CatalogMap | undefined)?.[declared]
        : undefined
    options[`${collectionViewSettingsIds.filterPrefix}${filterId}`] = ids.map(
      (id) => ({
        icon: catalog?.find((option) => option.id === id)?.icon,
        label: collectionViewOptionLabel(
          definition,
          filterId,
          id,
          catalogs,
          'filter',
        ),
        value: id,
      }),
    )
  }
  return options
}

export function CollectionViewSettings<D extends CollectionViewInput>({
  catalogs,
  definition,
  icons,
  onAction,
  onChange,
  savePreference,
  schema,
  state,
  texts,
}: Readonly<CollectionViewSettingsProps<D>>) {
  const resolved: CollectionViewTexts = texts
  const current = state as unknown as CollectionViewState
  const options = useMemo(
    () => runtimeFilterOptions(definition, current, catalogs),
    [catalogs, current, definition],
  )
  const defaultPageSize = useMemo(
    () =>
      (initialCollectionViewState(definition) as unknown as CollectionViewState)
        .pageSize,
    [definition],
  )

  return (
    <ViewSettingsMenu
      formatTriggerLabel={(label, count) =>
        formatCollectionViewText(resolved.filterCount, { count, label })
      }
      icons={icons as unknown as ViewSettingsIconMap}
      modifiedOutside={current.pageSize !== defaultPageSize}
      onSavePreference={
        savePreference
          ? () => onAction({ state, type: 'savePreference' })
          : undefined
      }
      onValueChange={(next, details) => {
        const change = changeFromViewSettings(definition, state, next, details)
        if (change !== null) onChange(change)
      }}
      options={options}
      schema={schema}
      value={
        collectionViewSettingsValue(
          definition,
          state,
        ) as unknown as SettingsValue
      }
    />
  )
}
