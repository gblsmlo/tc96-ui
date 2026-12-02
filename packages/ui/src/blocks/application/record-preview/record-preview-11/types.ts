import type {
  RecordPreviewStatus,
  RecordPreviewStatusLabels,
} from '@tc96/ui/patterns/records/preview/core'

export type RecordPreview11State =
  | 'dead'
  | 'done'
  | 'failed'
  | 'queued'
  | 'running'

export interface RecordPreview11Record {
  createdAt: string
  duration: string | null
  error: string | null
  errorSimulated?: boolean
  failureId: string | null
  finishedAt: string | null
  id: string
  kind: string
  movements: number | null
  publications: number | null
  startedAt: string | null
  state: RecordPreview11State
}

export type RecordPreview11Field =
  | 'createdAt'
  | 'duration'
  | 'error'
  | 'failure'
  | 'finishedAt'
  | 'kind'
  | 'movements'
  | 'publications'
  | 'startedAt'
  | 'state'

export type RecordPreview11Group = 'properties' | 'result'

export interface RecordPreview11Labels {
  close: string
  fallbackTitle: string
  fields: Record<RecordPreview11Field, string>
  groups: Record<RecordPreview11Group, string>
  kinds: Record<string, string>
  noDate: string
  noError: string
  noValue: string
  openFailure: string
  simulated: string
  states: Record<RecordPreview11State, string>
  status: RecordPreviewStatusLabels
}

export type RecordPreview11LabelsOverride = Partial<
  Omit<
    RecordPreview11Labels,
    'fields' | 'groups' | 'kinds' | 'states' | 'status'
  >
> & {
  fields?: Partial<RecordPreview11Labels['fields']>
  groups?: Partial<RecordPreview11Labels['groups']>
  kinds?: Record<string, string>
  states?: Partial<RecordPreview11Labels['states']>
  status?: Partial<RecordPreview11Labels['status']>
}

export interface RecordPreview11Props {
  /** Class names merged into the sheet popup. */
  className?: string
  /** Returns the element that takes focus when the sheet closes; the sheet decides when it is omitted. */
  finalFocus?: () => HTMLElement | null
  /** Overrides for the visible texts; each one falls back to the default label. */
  labels?: RecordPreview11LabelsOverride
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** Called when the sheet opens or closes. */
  onOpenChange: (open: boolean) => void
  /** Called with the id of the failure by Ver falha, which renders only when the run has a `failureId` and this is passed. */
  onOpenFailure?: (failureId: string) => void
  /** Called by the retry action of the error state. */
  onRetry?: () => void
  /** Whether the sheet is open. */
  open: boolean
  /** The record shown; `null` renders the not-found state under `labels.fallbackTitle`. */
  record: RecordPreview11Record | null
  /** Load state of the record; the sheet renders its loading, error and not-found states from it. Defaults to ready. */
  status?: RecordPreviewStatus
  /** IANA time zone that formats instants; defaults to the viewer zone. */
  timeZone?: string
}
