import type {
  RecordPreviewStatus,
  RecordPreviewStatusLabels,
} from '@tc96/ui/patterns/records/preview/core'

export interface RecordPreview9Lawsuit {
  caseNumber: string | null
  title: string
}

export interface RecordPreview9Record {
  availableOn: string
  caseNumber: string | null
  id: string
  kind: string
  lawsuit: RecordPreview9Lawsuit | null
  lawyers: readonly string[]
  text: string
  tribunal: string
}

export type RecordPreview9Field =
  | 'availableOn'
  | 'caseNumber'
  | 'lawsuit'
  | 'lawyers'

export type RecordPreview9Group = 'publication' | 'text'

export type RecordPreview9Action =
  | 'createDeadline'
  | 'createLawsuit'
  | 'createTask'
  | 'discard'
  | 'linkDeadline'
  | 'linkLawsuit'
  | 'more'
  | 'noDeadline'

export interface RecordPreview9Labels {
  actions: Record<RecordPreview9Action, string>
  close: string
  decisions: string
  expand: string
  fallbackTitle: string
  fields: Record<RecordPreview9Field, string>
  groups: Record<RecordPreview9Group, string>
  noCaseNumber: string
  noDate: string
  notRegistered: string
  openLawsuit: string
  status: RecordPreviewStatusLabels
  title: (kind: string, tribunal: string) => string
}

export type RecordPreview9LabelsOverride = Partial<
  Omit<RecordPreview9Labels, 'actions' | 'fields' | 'groups' | 'status'>
> & {
  actions?: Partial<RecordPreview9Labels['actions']>
  fields?: Partial<RecordPreview9Labels['fields']>
  groups?: Partial<RecordPreview9Labels['groups']>
  status?: Partial<RecordPreview9Labels['status']>
}

export interface RecordPreview9Props {
  /** Class names merged into the sheet popup. */
  className?: string
  /** Returns the element that takes focus when the sheet closes; the sheet decides when it is omitted. */
  finalFocus?: () => HTMLElement | null
  /** Overrides for the visible texts; each one falls back to the default label. */
  labels?: RecordPreview9LabelsOverride
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** Called by Criar prazo, which renders only when this is passed. */
  onCreateDeadline?: () => void
  /** Called by Cadastrar processo, which renders only when this is passed. */
  onCreateLawsuit?: () => void
  /** Called by Criar tarefa, which renders only when this is passed. */
  onCreateTask?: () => void
  /** Called by Descartar, which renders only when this is passed. */
  onDiscard?: () => void
  /** Called by the Expand button of the header, which renders only when this is passed. */
  onExpand?: () => void
  /** Called by Vincular a prazo, which renders only when this is passed. */
  onLinkDeadline?: () => void
  /** Called by Vincular a um processo, which renders only when this is passed. */
  onLinkLawsuit?: () => void
  /** Called by Sem prazo, which renders only when this is passed. */
  onNoDeadline?: () => void
  /** Called when the sheet opens or closes. */
  onOpenChange: (open: boolean) => void
  /** Called by the action that opens the lawsuit, which renders only when this is passed. */
  onOpenLawsuit?: () => void
  /** Called by the retry action of the error state. */
  onRetry?: () => void
  /** Whether the sheet is open. */
  open: boolean
  /** The record shown; `null` renders the not-found state under `labels.fallbackTitle`. */
  record: RecordPreview9Record | null
  /** Load state of the record; the sheet renders its loading, error and not-found states from it. Defaults to ready. */
  status?: RecordPreviewStatus
}
