'use client'

import { useMemo } from 'react'
import {
  ViewSwitcher,
  type ViewSwitcherDefinition,
  type ViewSwitcherIconMap,
} from '../../collection-toolbar/view-switcher/components'
import {
  formatCollectionViewText,
  pluralCollectionViewText,
} from '../lib/resolve-collection-view-texts'
import {
  actionFromViewSwitcher,
  changeFromViewSwitcher,
  collectionViewSwitcherIds,
  collectionViewSwitcherValue,
} from '../lib/view-switcher-bridge'
import type {
  CollectionViewInput,
  CollectionViewTexts,
  CollectionViewTextsOf,
  CollectionViewViewIds,
} from '../types/definition'
import type { CollectionViewIcon } from '../types/parts'
import type {
  CollectionViewAction,
  CollectionViewChangeOf,
  CollectionViewState,
  CollectionViewStateOf,
} from '../types/state'

export interface CollectionViewSwitcherProps<D extends CollectionViewInput> {
  definition: D
  schema: ViewSwitcherDefinition
  state: CollectionViewStateOf<D>
  texts: CollectionViewTextsOf<D>
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  locale: string
  counts:
    | { readonly [K in CollectionViewViewIds<D> | 'all']?: number }
    | undefined
  savedViews:
    | readonly {
        readonly id: string
        readonly label: string
        readonly icon?: string
      }[]
    | undefined
  modified: boolean
  pending: boolean
  onChange: (change: CollectionViewChangeOf<D>) => void
  onAction: (action: CollectionViewAction<D>) => void
}

export function CollectionViewSwitcher<D extends CollectionViewInput>({
  counts,
  definition,
  icons,
  locale,
  modified,
  onAction,
  onChange,
  pending,
  savedViews,
  schema,
  state,
  texts,
}: Readonly<CollectionViewSwitcherProps<D>>) {
  const resolved: CollectionViewTexts = texts
  const saved = definition.views?.saved === true
  const ids = collectionViewSwitcherIds

  const iconMap = icons as unknown as ViewSwitcherIconMap
  const runtimeViews = useMemo(
    () => ({
      [ids.savedGroup]: (savedViews ?? []).map((view) => ({
        icon: view.icon,
        id: `${ids.savedPrefix}${view.id}`,
        label: view.label,
      })),
    }),
    [ids.savedGroup, ids.savedPrefix, savedViews],
  )

  return (
    <ViewSwitcher
      counts={counts}
      formatCountLabel={(label, count) =>
        formatCollectionViewText(
          pluralCollectionViewText(resolved.viewCount, Number(count), locale),
          { count, label },
        )
      }
      icons={iconMap}
      locale={locale}
      modified={modified}
      onAction={
        saved
          ? (viewId, { action }) =>
              onAction(actionFromViewSwitcher<D>(viewId, action))
          : undefined
      }
      onCreate={
        saved
          ? () => onAction(actionFromViewSwitcher<D>(null, 'create'))
          : undefined
      }
      onValueChange={(next, { group }) =>
        onChange(changeFromViewSwitcher(definition, next, group))
      }
      pending={pending}
      schema={schema}
      value={collectionViewSwitcherValue(
        state as unknown as CollectionViewState,
      )}
      views={saved ? runtimeViews : undefined}
    />
  )
}
