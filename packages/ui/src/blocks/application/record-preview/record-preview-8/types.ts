import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'
import type {
  RecordPreviewStatus,
  RecordPreviewStatusLabels,
} from '@tc96/ui/patterns/records/preview/core'

export type RecordPreview8Person = PersonPropertyOption

export type RecordPreview8DeadlineStatus =
  | 'cancelled'
  | 'done'
  | 'drafting'
  | 'filed'
  | 'missed'
  | 'no_action'
  | 'open'
  | 'proposed'

export interface RecordPreview8Record {
  clientNames: readonly string[]
  daysLeft: string | null
  deadlineStatus: RecordPreview8DeadlineStatus
  fatalDate: string
  id: string
  internalDate: string | null
  kind: string
  label: string
  lawsuitTitle: string | null
  responsibleId: string | null
}

export type RecordPreview8Field =
  | 'client'
  | 'daysLeft'
  | 'fatalDate'
  | 'internalDate'
  | 'kind'
  | 'label'
  | 'lawsuit'
  | 'responsible'
  | 'status'

export type RecordPreview8Group = 'properties'

export interface RecordPreview8Labels {
  close: string
  confirm: string
  decisions: string
  expand: string
  fallbackTitle: string
  fields: Record<RecordPreview8Field, string>
  groups: Record<RecordPreview8Group, string>
  noClient: string
  noDate: string
  noDaysLeft: string
  noKind: string
  noLawsuit: string
  noResponsible: string
  reject: string
  status: RecordPreviewStatusLabels
  statuses: Record<RecordPreview8DeadlineStatus, string>
}

export type RecordPreview8LabelsOverride = Partial<
  Omit<RecordPreview8Labels, 'fields' | 'groups' | 'status' | 'statuses'>
> & {
  fields?: Partial<RecordPreview8Labels['fields']>
  groups?: Partial<RecordPreview8Labels['groups']>
  status?: Partial<RecordPreview8Labels['status']>
  statuses?: Partial<RecordPreview8Labels['statuses']>
}

export interface RecordPreview8Props {
  /** Class names merged into the sheet popup. */
  className?: string
  /** Returns the element that takes focus when the sheet closes; the sheet decides when it is omitted. */
  finalFocus?: () => HTMLElement | null
  /** Options that label the kind of the record. */
  kinds: readonly PropertyOption[]
  /** Overrides for the visible texts; each one falls back to the default label. */
  labels?: RecordPreview8LabelsOverride
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** Called by Confirmar for a proposed deadline, which renders only when this is passed. */
  onConfirm?: () => void
  /** Called by the Expand button of the header, which renders only when this is passed. */
  onExpand?: () => void
  /** Called when the sheet opens or closes. */
  onOpenChange: (open: boolean) => void
  /** Called by Rejeitar for a proposed deadline, which renders only when this is passed. */
  onReject?: () => void
  /** Called by the retry action of the error state. */
  onRetry?: () => void
  /** Whether the sheet is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordPreview8Person[]
  /** The record shown; `null` renders the not-found state under `labels.fallbackTitle`. */
  record: RecordPreview8Record | null
  /** Load state of the record; the sheet renders its loading, error and not-found states from it. Defaults to ready. */
  status?: RecordPreviewStatus
  /** IANA time zone that formats instants; defaults to the viewer zone. */
  timeZone?: string
}
