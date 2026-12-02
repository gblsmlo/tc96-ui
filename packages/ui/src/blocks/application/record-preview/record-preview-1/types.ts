import type {
  DatePropertyLabels,
  PropertyOption,
  SchedulePropertyLabels,
  ScheduleValue,
  SelectPropertyLabels,
  TagsPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'
import type {
  RecordPreviewStatus,
  RecordPreviewStatusLabels,
} from '@tc96/ui/patterns/records/preview/core'

export type RecordPreview1Person = PersonPropertyOption

export type RecordPreview1CatalogKey = 'priority' | 'status' | 'tags' | 'type'

export type RecordPreview1Catalog = Readonly<
  Record<RecordPreview1CatalogKey, readonly PropertyOption[]>
>

export interface RecordPreview1CatalogLabels {
  priority: Record<'high' | 'low' | 'medium' | 'urgent', string>
  status: Record<
    'backlog' | 'done' | 'in-progress' | 'in-review' | 'todo',
    string
  >
  tags: Record<'civil' | 'deadline' | 'labor' | 'urgent', string>
  type: Record<'filing' | 'hearing' | 'petition' | 'review', string>
}

export interface RecordPreview1Record {
  assignee: string | null
  createdAt: string
  createdBy: string | null
  description?: string | null
  due: string | null
  id: string
  overdue?: boolean
  priority: string | null
  schedule: ScheduleValue
  status: string | null
  tags: readonly string[]
  title: string
  type: string | null
  updatedAt: string
  visibility?: string | null
}

export type RecordPreview1Changes = Partial<
  Pick<
    RecordPreview1Record,
    | 'assignee'
    | 'due'
    | 'priority'
    | 'schedule'
    | 'status'
    | 'tags'
    | 'type'
    | 'visibility'
  >
>

export type RecordPreview1Field =
  | 'assignee'
  | 'createdAt'
  | 'createdBy'
  | 'due'
  | 'id'
  | 'priority'
  | 'reminders'
  | 'repeat'
  | 'schedule'
  | 'status'
  | 'tags'
  | 'type'
  | 'updatedAt'
  | 'visibility'

export type RecordPreview1Group = 'properties' | 'record' | 'schedule'

export interface RecordPreview1Labels {
  close: string
  copyId: string
  date: Partial<DatePropertyLabels>
  expand: string
  fallbackTitle: string
  fields: Record<RecordPreview1Field, string>
  groups: Record<RecordPreview1Group, string>
  noAssignee: string
  noCreator: string
  reminderCount: (count: number) => string
  schedule: Partial<SchedulePropertyLabels>
  select: Partial<SelectPropertyLabels>
  status: RecordPreviewStatusLabels
  tagPicker: Partial<TagsPropertyLabels>
  tagsPlaceholder: string
  visibilityPlaceholder: string
}

export type RecordPreview1LabelsOverride = Partial<
  Omit<RecordPreview1Labels, 'fields' | 'groups' | 'status'>
> & {
  fields?: Partial<RecordPreview1Labels['fields']>
  groups?: Partial<RecordPreview1Labels['groups']>
  status?: Partial<RecordPreview1Labels['status']>
}

export interface RecordPreview1Props {
  /** Option lists of the pickers, built with the catalog builder this block exports; falls back to the default catalog. */
  catalog?: RecordPreview1Catalog
  /** Class names merged into the sheet popup. */
  className?: string
  /** Returns the element that takes focus when the sheet closes; the sheet decides when it is omitted. */
  finalFocus?: () => HTMLElement | null
  /** Overrides for the visible texts; each one falls back to the default label. */
  labels?: RecordPreview1LabelsOverride
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** Called by the Expand button of the header, which renders only when this is passed. */
  onExpand?: () => void
  /** Called when the sheet opens or closes. */
  onOpenChange: (open: boolean) => void
  /** Called with the changed fields when the user edits a property in place; the app owns the record and persists the change. */
  onRecordChange: (changes: RecordPreview1Changes) => void
  /** Whether the sheet is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordPreview1Person[]
  /** Called by the retry action of the error state. */
  onRetry?: () => void
  /** The record shown; `null` renders the not-found state under `labels.fallbackTitle`. */
  record: RecordPreview1Record | null
  /** Load state of the record; the sheet renders its loading, error and not-found states from it. Defaults to ready. */
  status?: RecordPreviewStatus
  /** IANA time zone that formats instants; defaults to the viewer zone. */
  timeZone?: string
  /** Reference day of the date pickers. */
  today?: Date
  /** Options of the Visibility row; the row renders only when this is passed. */
  visibilities?: readonly PropertyOption[]
}
