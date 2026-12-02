import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'
import type { RichTextValue } from '@tc96/ui/patterns/rich-text-editor/rich-text-editor'

export type RecordDialog5Person = PersonPropertyOption

export interface RecordDialog5Values {
  body: RichTextValue
  priority: string
  responsible: string | null
  status: string
  title: string
}

export interface RecordDialog5Note extends RecordDialog5Values {
  id: string
}

export interface RecordDialog5Labels {
  bodyLabel: string
  bodyPlaceholder: string
  copyLink: string
  create: string
  creating: string
  editTitle: string
  newTitle: string
  priority: string
  priorityHigh: string
  priorityLow: string
  priorityMedium: string
  priorityNone: string
  priorityUrgent: string
  responsible: string
  save: string
  saveFailed: string
  saving: string
  status: string
  statusBacklog: string
  statusCanceled: string
  statusCompleted: string
  statusInProgress: string
  statusPlanned: string
  titleLabel: string
  titlePlaceholder: string
}

export interface RecordDialog5Props {
  /** Class names merged into the dialog popup. */
  className?: string
  /** Overrides for the visible texts, merged over the defaults. */
  labels?: Partial<RecordDialog5Labels>
  /** The note to edit; `null` creates a new note. */
  note?: RecordDialog5Note | null
  /** Called with the note id by the copy link action, which renders only when this is passed. */
  onCopyLink?: (id: string) => void
  /** Called when the dialog asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Called with the values when the user submits; the app saves them. */
  onSave: (values: RecordDialog5Values) => void | Promise<void>
  /** Whether the dialog is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordDialog5Person[]
  /** Options of the priority picker. */
  priorityOptions?: readonly PropertyOption[]
  /** Name of the record the note belongs to, shown as the trail before the title. */
  recordName: string
  /** Options of the status picker. */
  statusOptions?: readonly PropertyOption[]
}
