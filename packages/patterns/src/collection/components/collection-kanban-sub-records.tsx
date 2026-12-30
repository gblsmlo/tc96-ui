'use client'

import { ListChecksIcon } from '@phosphor-icons/react'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { type ReactNode, useState } from 'react'
import type { ChecklistItem } from '../../checklist/types'
import {
  KanbanCardActionButton,
  KanbanCardControl,
} from '../../kanban-card/components/kanban-card'
import { onDemand, useOnDemand } from '../../layout-shared/hooks/use-on-demand'
import { subRecordCreateDialog } from './sub-record-create-dialog-part'
import type {
  CollectionSubRecordCreateTexts,
  CollectionSubRecordDraft,
  CollectionSubRecordField,
  CollectionSubRecordFieldRenderer,
} from './collection-sub-record-create-dialog'
import type { CollectionSubRecordListTexts } from './collection-sub-record-list-dialog'

export interface CollectionKanbanSubRecordsTexts
  extends CollectionSubRecordCreateTexts, CollectionSubRecordListTexts {
  readonly viewSubRecords: string
}

const subRecordListDialog = onDemand(() =>
  import('./collection-sub-record-list-dialog').then(
    (module) => module.CollectionSubRecordListDialog,
  ),
)

export function CollectionKanbanSubRecords({
  countsCompleted,
  createFields,
  items,
  label,
  onCompletedChange,
  onCreate,
  onOpen,
  onQuickCreate,
  parentLabel,
  renderField,
  texts,
}: Readonly<{
  countsCompleted: boolean
  createFields: readonly CollectionSubRecordField[]
  items: readonly ChecklistItem[]
  label: string
  onCompletedChange: ((id: string, completed: boolean) => void) | undefined
  onCreate: (draft: CollectionSubRecordDraft) => void
  onOpen: (id: string) => void
  onQuickCreate: (title: string, completed: boolean) => void
  parentLabel: string
  renderField: CollectionSubRecordFieldRenderer
  texts: CollectionKanbanSubRecordsTexts
}>): ReactNode {
  const [dialog, setDialog] = useState<'create' | 'view' | null>(null)
  const CreateDialog = useOnDemand(subRecordCreateDialog)
  const ListDialog = useOnDemand(subRecordListDialog)
  const done = items.filter((item) => item.completed).length

  const request = () => {
    subRecordCreateDialog.request()
    subRecordListDialog.request()
  }
  const changeOpen = (open: boolean) => {
    if (!open) setDialog(null)
  }

  return (
    <KanbanCardControl data-slot="collection-kanban-sub-records">
      <Menu
        onOpenChange={(open) => {
          if (open) request()
        }}
      >
        <MenuTrigger render={<KanbanCardActionButton aria-label={label} />}>
          <ListChecksIcon aria-hidden="true" className="size-3.5" />
          <span className="tabular-nums">
            {countsCompleted ? `${done}/${items.length}` : items.length}
          </span>
        </MenuTrigger>
        <MenuPopup align="start">
          <MenuItem onClick={() => setDialog('create')}>
            {texts.createSubRecord}
          </MenuItem>
          <MenuItem onClick={() => setDialog('view')}>
            {texts.viewSubRecords}
          </MenuItem>
        </MenuPopup>
      </Menu>
      {ListDialog === null ? null : (
        <ListDialog
          items={items}
          label={label}
          onCompletedChange={onCompletedChange}
          onOpen={onOpen}
          onOpenChange={changeOpen}
          onQuickCreate={onQuickCreate}
          open={dialog === 'view'}
          parentLabel={parentLabel}
          texts={texts}
        />
      )}
      {CreateDialog === null ? null : (
        <CreateDialog
          createFields={createFields}
          onCreate={onCreate}
          onOpenChange={changeOpen}
          open={dialog === 'create'}
          parentLabel={parentLabel}
          renderField={renderField}
          texts={texts}
        />
      )}
    </KanbanCardControl>
  )
}
