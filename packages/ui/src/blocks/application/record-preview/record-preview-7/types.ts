import type {
  PropertyOption,
  SelectPropertyLabels,
  TagsPropertyLabels,
  TextPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'
import type {
  RecordPreviewStatus,
  RecordPreviewStatusLabels,
} from '@tc96/ui/patterns/records/preview/core'

export type RecordPreview7Person = PersonPropertyOption

export interface RecordPreview7Record {
  contractId: string | null
  createdAt: string
  description?: string | null
  id: string
  phaseId: string | null
  responsibleId: string | null
  tagIds: readonly string[]
  title: string
  updatedAt: string
}

export type RecordPreview7Changes = Partial<
  Pick<
    RecordPreview7Record,
    'contractId' | 'phaseId' | 'responsibleId' | 'tagIds'
  >
>

export type RecordPreview7Field =
  | 'contract'
  | 'createdAt'
  | 'id'
  | 'number'
  | 'phase'
  | 'responsible'
  | 'tags'
  | 'updatedAt'

export type RecordPreview7Group = 'properties' | 'record'

export interface RecordPreview7Labels {
  close: string
  copyId: string
  expand: string
  fallbackTitle: string
  fields: Record<RecordPreview7Field, string>
  groups: Record<RecordPreview7Group, string>
  noContract: string
  noNumber: string
  noPhase: string
  noResponsible: string
  select: Partial<SelectPropertyLabels>
  status: RecordPreviewStatusLabels
  tagPicker: Partial<TagsPropertyLabels>
  tagsPlaceholder: string
  text: Partial<TextPropertyLabels>
}

export type RecordPreview7LabelsOverride = Partial<
  Omit<RecordPreview7Labels, 'fields' | 'groups' | 'status'>
> & {
  fields?: Partial<RecordPreview7Labels['fields']>
  groups?: Partial<RecordPreview7Labels['groups']>
  status?: Partial<RecordPreview7Labels['status']>
}

export interface RecordPreview7Props {
  /** Class names merged into the sheet popup. */
  className?: string
  /** Contracts the user can pick for the record. */
  contracts: readonly PropertyOption[]
  /** Returns the element that takes focus when the sheet closes; the sheet decides when it is omitted. */
  finalFocus?: () => HTMLElement | null
  /** Overrides for the visible texts; each one falls back to the default label. */
  labels?: RecordPreview7LabelsOverride
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** Called by the Expand button of the header, which renders only when this is passed. */
  onExpand?: () => void
  /** Called when the sheet opens or closes. */
  onOpenChange: (open: boolean) => void
  /** Called with the changed fields when the user edits a property in place; the app owns the record and persists the change. */
  onRecordChange: (changes: RecordPreview7Changes) => void
  /** Called by the retry action of the error state. */
  onRetry?: () => void
  /** Whether the sheet is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordPreview7Person[]
  /** Phases the user can pick for the record. */
  phases: readonly PropertyOption[]
  /** Locks every editable property. */
  readOnly?: boolean
  /** Locks only the listed properties. */
  readOnlyFields?: readonly RecordPreview7Field[]
  /** The record shown; `null` renders the not-found state under `labels.fallbackTitle`. */
  record: RecordPreview7Record | null
  /** Load state of the record; the sheet renders its loading, error and not-found states from it. Defaults to ready. */
  status?: RecordPreviewStatus
  /** Tags the user can pick for the record. */
  tags: readonly PropertyOption[]
  /** IANA time zone that formats instants; defaults to the viewer zone. */
  timeZone?: string
}
