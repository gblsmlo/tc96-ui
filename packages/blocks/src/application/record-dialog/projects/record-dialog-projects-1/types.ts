import type { PropertyOption } from '@tc96/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/patterns/properties/display/person/person-option-content'

export type RecordDialogProjects1Person = PersonPropertyOption

export type RecordDialogProjects1DateField = 'startDate' | 'targetDate'

export interface RecordDialogProjects1Values {
  description: string
  lead: string | null
  priority: string
  repos: string[]
  startDate: string | null
  status: string
  targetDate: string | null
  title: string
}

export interface RecordDialogProjects1Labels {
  cancel: string
  /** Accessible name of the close button; without it the name is "Close". */
  close?: string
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

export interface RecordDialogProjects1Props {
  /** Class names merged into the dialog popup. */
  className?: string
  /** Overrides for the visible texts, merged over the defaults. */
  labels?: Partial<RecordDialogProjects1Labels>
  /** Called with the values when the user submits; the app saves them. */
  onCreate: (values: RecordDialogProjects1Values) => void | Promise<void>
  /** Called by the open as page button, which renders only when this is passed. */
  onOpenAsPage?: () => void
  /** Called when the dialog asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Whether the dialog is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordDialogProjects1Person[]
  /** Options of the priority picker. */
  priorityOptions?: readonly PropertyOption[]
  /** Repositories offered by the repository picker. */
  repos: readonly string[]
  /** Options of the status picker. */
  statusOptions?: readonly PropertyOption[]
}
