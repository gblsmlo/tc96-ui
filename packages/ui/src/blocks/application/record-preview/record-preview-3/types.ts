import type {
  DatePropertyLabels,
  PeoplePropertyLabels,
  PropertyOption,
  SelectPropertyLabels,
  TagsPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'
import type {
  RecordPreviewStatus,
  RecordPreviewStatusLabels,
} from '@tc96/ui/patterns/records/preview/core'

export type RecordPreview3Person = PersonPropertyOption

export type RecordPreview3Status = 'canceled' | 'done' | 'in-progress' | 'todo'

export type RecordPreview3Priority = 'high' | 'low' | 'medium' | 'urgent'

export type RecordPreview3CatalogKey = 'priority' | 'status'

export type RecordPreview3Catalog = Readonly<
  Record<RecordPreview3CatalogKey, readonly PropertyOption[]>
>

export interface RecordPreview3CatalogLabels {
  priority: Record<RecordPreview3Priority, string>
  status: Record<RecordPreview3Status, string>
}

export interface RecordPreview3Record {
  assigneeIds: readonly string[]
  creatorId: string | null
  description?: string | null
  dueAt: string | null
  id: string
  kindId: string | null
  overdue?: boolean
  priority: string | null
  status: string
  tagIds: readonly string[]
  title: string
  updatedAt: string
}

export type RecordPreview3Changes = Partial<
  Pick<
    RecordPreview3Record,
    'assigneeIds' | 'dueAt' | 'kindId' | 'priority' | 'status' | 'tagIds'
  >
>

export type RecordPreview3Field =
  | 'assignees'
  | 'creator'
  | 'due'
  | 'id'
  | 'kind'
  | 'priority'
  | 'status'
  | 'tags'
  | 'updated'

export type RecordPreview3Group = 'properties' | 'record'

export interface RecordPreview3Labels {
  close: string
  copyId: string
  date: Partial<DatePropertyLabels>
  expand: string
  fallbackTitle: string
  fields: Record<RecordPreview3Field, string>
  groups: Record<RecordPreview3Group, string>
  noCreator: string
  noKind: string
  noPriority: string
  peoplePicker: Partial<PeoplePropertyLabels>
  select: Partial<SelectPropertyLabels>
  status: RecordPreviewStatusLabels
  tagPicker: Partial<TagsPropertyLabels>
  tagsPlaceholder: string
  unassigned: string
}

export type RecordPreview3LabelsOverride = Partial<
  Omit<RecordPreview3Labels, 'fields' | 'groups' | 'status'>
> & {
  fields?: Partial<RecordPreview3Labels['fields']>
  groups?: Partial<RecordPreview3Labels['groups']>
  status?: Partial<RecordPreview3Labels['status']>
}

export interface RecordPreview3Props {
  /** Option lists of the pickers, built with the catalog builder this block exports; falls back to the default catalog. */
  catalog?: RecordPreview3Catalog
  /** Class names merged into the sheet popup. */
  className?: string
  /** Returns the element that takes focus when the sheet closes; the sheet decides when it is omitted. */
  finalFocus?: () => HTMLElement | null
  /** Options that label the kind of the record. */
  kinds: readonly PropertyOption[]
  /** Overrides for the visible texts; each one falls back to the default label. */
  labels?: RecordPreview3LabelsOverride
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** Called by the Expand button of the header, which renders only when this is passed. */
  onExpand?: () => void
  /** Called when the sheet opens or closes. */
  onOpenChange: (open: boolean) => void
  /** Called with the changed fields when the user edits a property in place; the app owns the record and persists the change. */
  onRecordChange: (changes: RecordPreview3Changes) => void
  /** Called by the retry action of the error state. */
  onRetry?: () => void
  /** Whether the sheet is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordPreview3Person[]
  /** The record shown; `null` renders the not-found state under `labels.fallbackTitle`. */
  record: RecordPreview3Record | null
  /** Load state of the record; the sheet renders its loading, error and not-found states from it. Defaults to ready. */
  status?: RecordPreviewStatus
  /** Tags the user can pick for the record. */
  tags: readonly PropertyOption[]
  /** IANA time zone that formats instants; defaults to the viewer zone. */
  timeZone?: string
}
