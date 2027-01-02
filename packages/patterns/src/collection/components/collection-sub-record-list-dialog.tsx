'use client'

import { type ReactNode, useState } from 'react'
import { Checklist } from '../../checklist/composition/checklist/checklist'
import type { ChecklistItem } from '../../checklist/types'
import { RecordDialog } from '../../records/record-dialog/composition/record-dialog/record-dialog'

export interface CollectionSubRecordListTexts {
  readonly addSubRecord: string
  readonly close: string
  readonly draftCompleted: string
  readonly draftTitle: string
  readonly openRecord: (label: string) => string
  readonly progress: (completed: number, total: number) => string
}

const ignore = () => undefined

export function CollectionSubRecordListDialog({
  items,
  label,
  onCompletedChange,
  onOpen,
  onOpenChange,
  onQuickCreate,
  open,
  parentLabel,
  texts,
}: Readonly<{
  items: readonly ChecklistItem[]
  label: string
  onCompletedChange: ((id: string, completed: boolean) => void) | undefined
  onOpen: (id: string) => void
  onOpenChange: (open: boolean) => void
  onQuickCreate: (title: string, completed: boolean) => void
  open: boolean
  parentLabel: string
  texts: CollectionSubRecordListTexts
}>): ReactNode {
  const [itemDraft, setItemDraft] = useState('')
  return (
    <RecordDialog
      closeLabel={texts.close}
      onOpenChange={(next) => {
        if (!next) setItemDraft('')
        onOpenChange(next)
      }}
      onSubmit={() => true}
      open={open}
      submitLabel={texts.close}
      title={parentLabel}
    >
      <Checklist
        ariaLabel={label}
        items={items}
        labels={{
          draftCompleted: texts.draftCompleted,
          draftTitle: texts.draftTitle,
          openItem: texts.openRecord,
          progress: texts.progress,
        }}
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
  )
}
