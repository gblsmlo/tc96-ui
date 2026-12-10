'use client'

import { type ReactNode, useMemo } from 'react'
import {
  ActionBar,
  type ActionBarGroup,
} from '../../action-bar/components/action-bar'
import {
  formatCollectionViewText,
  pluralCollectionViewText,
} from '../lib/resolve-collection-view-texts'
import {
  type CollectionViewSelectionAction,
  resolveCollectionViewSelectionActions,
} from '../lib/selection-actions'
import type {
  CollectionViewInput,
  CollectionViewRecordOf,
  CollectionViewTexts,
  CollectionViewTextsOf,
} from '../types/definition'
import type {
  CollectionViewCatalogsOf,
  CollectionViewIcon,
  CollectionViewRun,
} from '../types/parts'
import type {
  CollectionViewAction,
  CollectionViewChangeOf,
  CollectionViewStateOf,
} from '../types/state'

export interface CollectionViewSelectionBarProps<
  D extends CollectionViewInput,
> {
  definition: D
  state: CollectionViewStateOf<D>
  records: readonly CollectionViewRecordOf<D>[]
  catalogs: CollectionViewCatalogsOf<D>
  texts: CollectionViewTextsOf<D>
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  locale: string
  selectedRows: readonly CollectionViewRecordOf<D>[]
  handlers:
    | Readonly<Record<string, ((run: CollectionViewRun) => void) | undefined>>
    | undefined
  onClearSelection: () => void
  onChange: (change: CollectionViewChangeOf<D>) => void
  onAction: (action: CollectionViewAction<D>) => void
  reloading?: boolean
}

export function CollectionViewSelectionBar<D extends CollectionViewInput>({
  catalogs,
  definition,
  handlers,
  icons,
  locale,
  onAction,
  onChange,
  onClearSelection,
  records,
  reloading = false,
  selectedRows,
  state,
  texts,
}: Readonly<CollectionViewSelectionBarProps<D>>): ReactNode {
  const resolved: CollectionViewTexts = texts
  const offered = useMemo(
    () =>
      resolveCollectionViewSelectionActions(
        definition,
        state,
        records,
        catalogs,
      ),
    [catalogs, definition, records, state],
  )

  const run = (action: CollectionViewSelectionAction<D>, choice?: string) => {
    onChange({ cause: 'action', selectedIds: [], type: 'select' })
    const payload: CollectionViewRun =
      choice === undefined ? { ids: action.ids } : { choice, ids: action.ids }
    if (action.added) {
      handlers?.[String(action.id)]?.(payload)
      return
    }
    onAction({
      ...payload,
      action: action.id,
      type: 'run',
    } as unknown as CollectionViewAction<D>)
  }

  const iconOf = (name: string | undefined): ReactNode => {
    const Icon = name === undefined ? undefined : icons[name]
    return Icon === undefined ? undefined : <Icon />
  }

  const actions: ActionBarGroup<CollectionViewRecordOf<D>>[] = [
    {
      items: offered.map((action) => ({
        disabled: reloading || action.disabled,
        icon: iconOf(action.icon),
        id: String(action.id),
        label: action.label,
        onSelect: action.choices === null ? () => run(action) : undefined,
        variant: action.tone,
        submenu:
          action.choices === null
            ? undefined
            : [
                {
                  items: action.choices.map((choice) => ({
                    id: choice.id,
                    label: choice.label,
                    onSelect: () => run(action, choice.id),
                  })),
                },
              ],
      })),
    },
  ]

  return (
    <ActionBar
      actions={actions}
      clearSelectionLabel={resolved.clearSelection}
      formatSelection={(count) =>
        formatCollectionViewText(
          pluralCollectionViewText(resolved.selectedCount, count, locale),
          { count },
        )
      }
      label={resolved.selectionActions}
      onClearSelection={onClearSelection}
      selectedCount={selectedRows.length}
      selectedRows={selectedRows}
    />
  )
}
