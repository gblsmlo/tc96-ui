import type {
  PropertyOption,
  SchedulePropertyLabels,
  ScheduleValue,
  TagsPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'

export type TasksRecordDialogPerson = PersonPropertyOption

export type TasksRecordDialogOption = PropertyOption

export type TasksRecordDialogPropertyId =
  | 'assignee'
  | 'due'
  | 'priority'
  | 'schedule'
  | 'status'
  | 'tags'
  | 'type'
  | 'visibility'

export interface TasksRecordDialogValues {
  assignee: string | null
  description: string
  due: string | null
  priority: string
  schedule: ScheduleValue
  status: string
  tags: string[]
  title: string
  type: string | null
  visibility: string
}

export interface TasksRecordDialogLabels {
  cancel: string
  createMore: string
  date: { clear: string }
  description: string
  descriptionPlaceholder: string
  moreProperties: string
  openAsPage: string
  priorityHigh: string
  priorityLow: string
  priorityMedium: string
  priorityNone: string
  priorityUrgent: string
  properties: Record<TasksRecordDialogPropertyId, string>
  saveFailed: string
  schedule: Partial<SchedulePropertyLabels>
  statusCanceled: string
  statusCompleted: string
  statusInProgress: string
  statusPending: string
  submit: string
  submitting: string
  tagsPicker: TagsPropertyLabels
  titleAncestor: string
  titleLabel: string
  titlePlaceholder: string
  titleRequired: string
  titleText: string
  typeNone: string
  visibilityRestricted: string
  visibilityWorkspace: string
}

export interface TasksRecordDialogProps {
  /** Class names merged into the dialog popup. */
  className?: string
  /** Properties shown when the dialog first opens, in this order; the add-property menu changes them afterwards. Defaults to status, priority, schedule and due. */
  defaultProperties?: readonly TasksRecordDialogPropertyId[]
  /** Values the form starts with and returns to after a create with create-more on. */
  defaultValues?: Partial<TasksRecordDialogValues>
  /** Overrides for the visible texts, merged over the defaults. */
  labels?: Partial<TasksRecordDialogLabels>
  /** BCP 47 tag used to format dates; defaults to `pt-BR`. */
  locale?: string
  /** Called with the values when the user submits a title; the app saves them. A rejection shows its message in the dialog. */
  onCreate: (values: TasksRecordDialogValues) => void | Promise<void>
  /** Called by the open as page button, which renders only when this is passed. */
  onOpenAsPage?: () => void
  /** Called when the dialog asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Called with the shown properties when the user adds or removes one, so the app can remember the choice. */
  onPropertiesChange?: (
    properties: readonly TasksRecordDialogPropertyId[],
  ) => void
  /** Whether the dialog is open. */
  open: boolean
  /** People offered by the assignee picker. */
  people: readonly TasksRecordDialogPerson[]
  /** Options of the priority picker. */
  priorityOptions?: readonly PropertyOption[]
  /** Options of the status picker. */
  statusOptions?: readonly PropertyOption[]
  /** Tags offered by the tags picker; without them the Tags property is not offered. */
  tags?: readonly PropertyOption[]
  /** Options of the type picker; without them the Type property is not offered. */
  typeOptions?: readonly PropertyOption[]
  /** Options of the visibility picker. */
  visibilityOptions?: readonly PropertyOption[]
}
