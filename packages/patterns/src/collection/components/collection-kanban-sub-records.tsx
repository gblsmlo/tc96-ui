'use client'

import { ListChecksIcon } from '@phosphor-icons/react'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { type ReactNode, useState } from 'react'
import { Checklist } from '../../checklist/composition/checklist/checklist'
import type { ChecklistItem } from '../../checklist/types'
import {
  KanbanCardActionButton,
  KanbanCardControl,
} from '../../kanban-card/components/kanban-card'
import { RecordDialog } from '../../record-dialog/composition/record-dialog/record-dialog'
import { RecordDialogHeadline } from '../../record-dialog/composition/record-dialog/record-dialog-headline'
import { RecordDialogRowShell } from '../../record-dialog/composition/record-dialog/record-dialog-shells'
import { RecordGroupRow } from '../../record-group/composition/record-group-row/record-group-row'

export interface CollectionSubRecordDraft {
  readonly description?: string
  readonly title: string
  readonly values: Readonly<Record<string, unknown>>
}

export interface CollectionSubRecordField {
  readonly id: string
  readonly label: string
}

export interface CollectionKanbanSubRecordsTexts {
  readonly addSubRecord: string
  readonly cancel: string
  readonly close: string
  readonly createSubRecord: string
  readonly newSubRecord: string
  readonly subRecordDescription: string
  readonly subRecordTitle: string
  readonly viewSubRecords: string
}

const ignore = () => undefined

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
  renderField: (
    id: string,
    values: Readonly<Record<string, unknown>>,
    onChange: (field: string, value: unknown) => void,
  ) => ReactNode
  texts: CollectionKanbanSubRecordsTexts
}>): ReactNode {
  const [dialog, setDialog] = useState<'create' | 'view' | null>(null)
  const [itemDraft, setItemDraft] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [values, setValues] = useState<Readonly<Record<string, unknown>>>({})
  const done = items.filter((item) => item.completed).length

  const close = () => {
    setDialog(null)
    setItemDraft('')
    setTitle('')
    setDescription('')
    setValues({})
  }
  const changeValue = (field: string, value: unknown) =>
    setValues((current) => ({ ...current, [field]: value }))

  return (
    <KanbanCardControl data-slot="collection-kanban-sub-records">
      <Menu>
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
      <RecordDialog
        onOpenChange={(open) => {
          if (!open) close()
        }}
        onSubmit={() => true}
        open={dialog === 'view'}
        submitLabel={texts.close}
        title={parentLabel}
      >
        <Checklist
          ariaLabel={label}
          items={items}
          newItemPlaceholder={texts.addSubRecord}
          newItemTitle={itemDraft}
          onCreate={(created, completed) => {
            onQuickCreate(created, completed)
            setItemDraft('')
          }}
          onItemClick={(item) => onOpen(item.id)}
          onItemCompletionChange={onCompletedChange ?? ignore}
          onItemMove={ignore}
          onItemRename={ignore}
          onNewItemTitleChange={setItemDraft}
          readOnly={onCompletedChange === undefined}
          variant="plain"
        />
      </RecordDialog>
      <RecordDialog
        cancelLabel={texts.cancel}
        onOpenChange={(open) => {
          if (!open) close()
        }}
        onSubmit={() => {
          const trimmed = description.trim()
          onCreate({
            ...(trimmed === '' ? {} : { description: trimmed }),
            title: title.trim(),
            values,
          })
          return true
        }}
        open={dialog === 'create'}
        stretchBody
        submitDisabled={title.trim() === ''}
        submitLabel={texts.createSubRecord}
        title={texts.newSubRecord}
        titleAncestor={parentLabel}
      >
        <RecordDialogHeadline
          description={description}
          descriptionLabel={texts.subRecordDescription}
          descriptionMinHeight
          descriptionPlaceholder={texts.subRecordDescription}
          onDescriptionChange={setDescription}
          onTitleChange={setTitle}
          title={title}
          titleLabel={texts.subRecordTitle}
          titlePlaceholder={texts.subRecordTitle}
        />
        {createFields.length > 0 ? (
          <RecordDialogRowShell>
            {createFields.map((field) => (
              <RecordGroupRow key={field.id} label={field.label}>
                {renderField(field.id, values, changeValue)}
              </RecordGroupRow>
            ))}
          </RecordDialogRowShell>
        ) : null}
      </RecordDialog>
    </KanbanCardControl>
  )
}
