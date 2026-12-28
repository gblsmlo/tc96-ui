import type { PersonPropertyOption } from '@tc96/patterns/properties/display/person/person-option-content'

export type RecordDialogLegal2Person = PersonPropertyOption

export type RecordDialogLegal2Regime = 'business' | 'calendar'

export interface RecordDialogLegal2Kind {
  /** Days the kind counts, shown beside its label. */
  days: number
  id: string
  label: string
  regime: RecordDialogLegal2Regime
}

export interface RecordDialogLegal2Lawsuit {
  /** A deadline of the lawsuit that is still open, shown so the same one is not created twice. */
  activeDeadline?: { fatalDate: string; name: string }
  court?: string
  id: string
  /** Matched by the search, with or without its punctuation. */
  number?: string
  title: string
}

export interface RecordDialogLegal2Publication {
  /** Day the publication became available, as `YYYY-MM-DD`; the count starts from it. */
  availableOn: string
  excerpt?: string
  id: string
  lawsuitId: string
  title: string
}

/** What the count needs. `kindId` is `null` for a custom count, which sends `custom` instead. */
export interface RecordDialogLegal2CountRequest {
  availableOn: string
  custom: {
    days: number
    internalOffsetDays: number
    regime: RecordDialogLegal2Regime
  } | null
  doubled: boolean
  kindId: string | null
  lawsuitId: string
}

export interface RecordDialogLegal2CountedDates {
  /** Days counted, doubling included. */
  countedDays: number
  fatalDate: string
  internalDate: string
  /** Business days between the internal date and the fatal one. */
  internalOffsetDays: number
  publishedOn: string
  regime: RecordDialogLegal2Regime
  /** Days between the first date and the fatal one that do not count, each with the reason to show. */
  skipped: readonly { date: string; reason: string }[]
}

/** The answer to a request. `request` is the object the dialog asked with: an answer to another request is not shown. */
export type RecordDialogLegal2Count = {
  request: RecordDialogLegal2CountRequest
} & (
  | { dates: RecordDialogLegal2CountedDates; status: 'counted' }
  | { message: string; status: 'refused' }
)

interface RecordDialogLegal2DeadlineBase {
  lawsuitId: string
  name: string
  ownerId: string
  publicationId: string | null
}

export type RecordDialogLegal2Deadline = RecordDialogLegal2DeadlineBase &
  (
    | {
        count: RecordDialogLegal2CountRequest
        doublingReason: string | null
        mode: 'counted'
      }
    | {
        fatalDate: string
        /** `null` leaves the date to the app, two business days before the fatal one. */
        internalDate: string | null
        mode: 'manual'
        reason: string
      }
  )

export type RecordDialogLegal2FieldId =
  | 'availableOn'
  | 'custom'
  | 'doubled'
  | 'doublingReason'
  | 'fatalDate'
  | 'internalDate'
  | 'kind'
  | 'manualReason'
  | 'owner'

export interface RecordDialogLegal2Text {
  fallback: string
  label: string
}

export interface RecordDialogLegal2Labels {
  back: string
  cancel: string
  close: string
  count: {
    /** Name of the card. */
    heading: string
    byHand: string
    captions: {
      available: (day: string) => string
      fatal: (day: string) => string
      published: (day: string) => string
    }
    counting: string
    days: (days: number, regime: RecordDialogLegal2Regime) => string
    fatal: string
    incomplete: string
    internal: string
    offset: (days: number) => string
    offsetLabel: string
    overdue: (days: number) => string
    skipped: (days: number) => string
    skippedDays: (days: number) => string
  }
  custom: string
  /** Name of the field with the days of a custom count. */
  customDays: string
  failed: string
  fields: Record<RecordDialogLegal2FieldId, RecordDialogLegal2Text>
  manual: { back: string; notice: string }
  name: RecordDialogLegal2Text
  origin: {
    active: string
    activeDeadline: (name: string, day: string) => string
    empty: string
    lawsuits: string
    publications: string
    results: string
    search: string
    submit: string
    submitting: string
  }
  publication: { heading: string; read: string }
  regime: string
  regimes: Record<RecordDialogLegal2Regime, string>
  required: string
  submit: string
  submitting: string
  title: string
}

export interface RecordDialogLegal2Props {
  className?: string
  /** The answer to the last `onCountRequest`; the dialog shows a placeholder until it arrives. */
  count?: RecordDialogLegal2Count
  /** Id of the signed-in person, preselected as the owner. */
  currentUserId?: string
  /** Deadline kinds of the chosen lawsuit; the first one is preselected. With none the count is a custom one. */
  kinds: readonly RecordDialogLegal2Kind[]
  labels?: Partial<RecordDialogLegal2Labels>
  /** Opens the dialog on the form, with no way back to the choice of the lawsuit. */
  lawsuitId?: string
  lawsuits: readonly RecordDialogLegal2Lawsuit[]
  locale?: string
  /** Called with what to count, on opening the form and on every change that moves the dates. */
  onCountRequest: (request: RecordDialogLegal2CountRequest) => void
  /** Creates the deadline. A rejection keeps the dialog open and shows its message. */
  onCreate: (deadline: RecordDialogLegal2Deadline) => Promise<void> | void
  /** Called before the form opens, for the app to load `kinds`. A rejection keeps the choice open and shows its message. */
  onLawsuitChoose?: (lawsuitId: string) => Promise<void> | void
  onOpenChange: (open: boolean) => void
  /** Opens the whole publication; without it the card has no button. */
  onPublicationOpen?: (publicationId: string) => void
  open: boolean
  owners: readonly RecordDialogLegal2Person[]
  /** Opens the dialog on the form, from this publication: its lawsuit and its date come filled. */
  publicationId?: string
  publications?: readonly RecordDialogLegal2Publication[]
  /** The current day, as `YYYY-MM-DD`: the first date of a deadline with no publication, and what tells a past one. */
  today: string
}
