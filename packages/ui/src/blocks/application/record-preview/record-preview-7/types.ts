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
  /** Id of the contract the matter is billed under; absent or `null` shows the no-contract text. */
  contractId?: string | null
  /** ISO instant the record was created; the row is hidden when absent. */
  createdAt?: string
  /** Prose shown under the title, read-only. */
  description?: string | null
  /** Id of the record, copyable in the Record group. */
  id: string
  /** Case number shown in the number row; `null` or absent shows the no-number text. */
  number?: string | null
  /** Id of the responsible lawyer, one of `people`. */
  ownerId: string | null
  /** Id of the current phase, one of `phases`. */
  phaseId: string | null
  /** Ids of the tags, each one of `tags`. */
  tagIds: readonly string[]
  /** Title of the record, shown as the sheet title. */
  title: string
  /** ISO instant the record was last updated; the row is hidden when absent. */
  updatedAt?: string
}

export type RecordPreview7Changes = Partial<
  Pick<RecordPreview7Record, 'contractId' | 'ownerId' | 'phaseId' | 'tagIds'>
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
