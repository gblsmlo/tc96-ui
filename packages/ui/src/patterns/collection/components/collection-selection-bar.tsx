'use client'

import { type ReactNode, useMemo } from 'react'
import {
  ActionBar,
  type ActionBarGroup,
} from '../../action-bar/components/action-bar'
import {
  formatCollectionText,
  pluralCollectionText,
} from '../lib/resolve-collection-texts'
import {
  type CollectionSelectionAction,
  resolveCollectionSelectionActions,
} from '../lib/selection-actions'
import type {
  CollectionDefinition,
  CollectionRecordOf,
  CollectionTexts,
  CollectionTextsOf,
} from '../types/definition'
import type {
  CollectionCatalogsOf,
  CollectionIcon,
  CollectionRun,
} from '../types/parts'
import type {
  CollectionAction,
  CollectionChangeOf,
  CollectionStateOf,
} from '../types/state'

export interface CollectionSelectionBarProps<D extends CollectionDefinition> {
  definition: D
  state: CollectionStateOf<D>
  records: readonly CollectionRecordOf<D>[]
  catalogs: CollectionCatalogsOf<D>
  texts: CollectionTextsOf<D>
  icons: Readonly<Record<string, CollectionIcon | undefined>>
  locale: string
  selectedRows: readonly CollectionRecordOf<D>[]
  handlers:
    | Readonly<Record<string, ((run: CollectionRun) => void) | undefined>>
    | undefined
  onClearSelection: () => void
  onChange: (change: CollectionChangeOf<D>) => void
  onAction: (action: CollectionAction<D>) => void
  reloading?: boolean
}

export function CollectionSelectionBar<D extends CollectionDefinition>({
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
}: Readonly<CollectionSelectionBarProps<D>>): ReactNode {
  const resolved: CollectionTexts = texts
  const offered = useMemo(
    () =>
      resolveCollectionSelectionActions(definition, state, records, catalogs),
    [catalogs, definition, records, state],
  )

  const run = (action: CollectionSelectionAction<D>, choice?: string) => {
    onChange({ cause: 'action', selectedIds: [], type: 'select' })
    const payload: CollectionRun =
      choice === undefined ? { ids: action.ids } : { choice, ids: action.ids }
    if (action.added) {
      handlers?.[String(action.id)]?.(payload)
      return
    }
    onAction({
      ...payload,
      action: action.id,
      type: 'run',
    } as unknown as CollectionAction<D>)
  }

  const iconOf = (name: string | undefined): ReactNode => {
    const Icon = name === undefined ? undefined : icons[name]
    return Icon === undefined ? undefined : <Icon />
  }

  const actions: ActionBarGroup<CollectionRecordOf<D>>[] = [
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
        formatCollectionText(
          pluralCollectionText(resolved.selectedCount, count, locale),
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
