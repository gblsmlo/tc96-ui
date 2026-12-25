import type { PropertyOption } from '@tc96/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/patterns/properties/display/person/person-option-content'

export type RecordDialogLeads1Stage = 'new' | 'contacted' | 'qualified'

export type RecordDialogLeads1Source =
  'referral' | 'website' | 'ads' | 'event' | 'outbound'

export type RecordDialogLeads1NextAction =
  'call' | 'email' | 'meeting' | 'proposal' | 'follow-up'

export type RecordDialogLeads1Person = PersonPropertyOption

export interface RecordDialogLeads1Values {
  description: string
  nextAction: RecordDialogLeads1NextAction | null
  ownerId: string | null
  source: RecordDialogLeads1Source | null
  stage: RecordDialogLeads1Stage
  title: string
}

export type RecordDialogLeads1DefaultValues = Partial<
  Omit<RecordDialogLeads1Values, 'description' | 'stage'> & {
    /** The value of one of the `stageOptions`. */
    stage: string
  }
>

export interface RecordDialogLeads1Labels {
  addNextAction: string
  addSource: string
  cancel: string
  /** Accessible name of the close button; without it the name is "Close". */
  close?: string
  createMore: string
  description: string
  descriptionPlaceholder: string
  nextAction: string
  nextActionCall: string
  nextActionEmail: string
  nextActionFollowUp: string
  nextActionMeeting: string
  nextActionProposal: string
  noOwner: string
  owner: string
  saveFailed: string
  source: string
  sourceAds: string
  sourceEvent: string
  sourceOutbound: string
  sourceReferral: string
  sourceWebsite: string
  stage: string
  stageContacted: string
  stageNew: string
  stageQualified: string
  submit: string
  submitting: string
  title: string
  titleAncestor: string
  titlePlaceholder: string
  titleText: string
}

export interface RecordDialogLeads1Props {
  /** Class names merged into the dialog popup. */
  className?: string
  /** The values each opening starts with, and returns to after a create with create-more on. Without `stage`, it starts on `new`. */
  defaultValues?: RecordDialogLeads1DefaultValues
  /** Overrides for the visible texts, merged over the defaults. */
  labels?: Partial<RecordDialogLeads1Labels>
  /** Options of the next action picker. */
  nextActionOptions?: readonly PropertyOption[]
  /** Called with the values when the user submits; the app saves them. */
  onCreate: (values: RecordDialogLeads1Values) => void | Promise<void>
  /** Called when the dialog asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Whether the dialog is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordDialogLeads1Person[]
  /** Options of the source picker. */
  sourceOptions?: readonly PropertyOption[]
  /** Options of the stage picker. */
  stageOptions?: readonly PropertyOption[]
}
