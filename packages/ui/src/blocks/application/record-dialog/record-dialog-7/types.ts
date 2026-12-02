import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'

export type RecordDialog7Person = PersonPropertyOption

export type RecordDialog7DateField = 'startDate' | 'targetDate'

export interface RecordDialog7Values {
  description: string
  lead: string | null
  priority: string
  repos: string[]
  startDate: string | null
  status: string
  targetDate: string | null
  title: string
}

export interface RecordDialog7Labels {
  cancel: string
  createMore: string
  date: { clear: string; fallback: string }
  description: string
  descriptionPlaceholder: string
  lead: string
  moreProperties: string
  openAsPage: string
  priority: string
  priorityHigh: string
  priorityLow: string
  priorityMedium: string
  priorityNone: string
  priorityUrgent: string
  repos: string
  saveFailed: string
  startDate: string
  status: string
  statusBacklog: string
  statusCanceled: string
  statusCompleted: string
  statusInProgress: string
  statusPlanned: string
  submit: string
  submitting: string
  targetDate: string
  title: string
  titleAncestor: string
  titleLabel: string
  titlePlaceholder: string
  titleText: string
}

export interface RecordDialog7Props {
  /** Class names merged into the dialog popup. */
  className?: string
  /** Overrides for the visible texts, merged over the defaults. */
  labels?: Partial<RecordDialog7Labels>
  /** Called with the values when the user submits; the app saves them. */
  onCreate: (values: RecordDialog7Values) => void | Promise<void>
  /** Called by the open as page button, which renders only when this is passed. */
  onOpenAsPage?: () => void
  /** Called when the dialog asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Whether the dialog is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordDialog7Person[]
  /** Options of the priority picker. */
  priorityOptions?: readonly PropertyOption[]
  /** Repositories offered by the repository picker. */
  repos: readonly string[]
  /** Options of the status picker. */
  statusOptions?: readonly PropertyOption[]
}
