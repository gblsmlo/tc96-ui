import type { PersonPropertyOption } from '@tc96/patterns/properties/display/person/person-option-content'
import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type {
  EventAvailability,
  EventCalendar,
  EventType,
} from '@tc96/primitives/lib/vocabulary'
import type { RecordDialogCalendarLabels } from './calendar-labels'
import type { CalendarRecordDialogSchema } from './calendar-schema-ui'

export interface RecordDialogCalendarSlot {
  date: string
  end: string
  start: string
}

export type RecordDialogCalendarPerson = PersonPropertyOption

export type RecordDialogCalendarFormValues =
  RecordDialogValue<CalendarRecordDialogSchema>

export interface RecordDialogCalendarValues {
  allDay: boolean
  availability: EventAvailability
  calendar: EventCalendar
  description: string
  end: string
  eventType: EventType
  frequency: string | null
  guestIds: readonly string[]
  location: string
  reminderMinutes: readonly number[]
  start: string
  title: string
  until: string | null
}

export interface RecordDialogCalendarProps extends Omit<
  RecordDialogFormProps<CalendarRecordDialogSchema>,
  | 'defaultValues'
  | 'icons'
  | 'layout'
  | 'onCreate'
  | 'options'
  | 'schema'
  | 'variant'
> {
  /** Called with the values when the user submits; the app saves them. A rejection shows its message in the dialog. */
  onCreate: (values: RecordDialogCalendarValues) => void | Promise<void>
  /** People offered by the guests picker. */
  people: readonly RecordDialogCalendarPerson[]
  /** Values the form opens with, such as the entry being edited; they win over the defaults and over `slot`, and are read when the dialog opens. */
  draft?: Partial<RecordDialogCalendarFormValues>
  /** Overrides the messages of an incomplete or inverted time window. */
  labels?: Partial<RecordDialogCalendarLabels>
  /** The schema of the dialog with the app's own texts and choices, built with `extendRecordDialog(calendarRecordDialogSchema, …)`; it keeps the property ids. Defaults to `calendarRecordDialogSchema`. */
  schema?: RecordDialogDefinition
  /** The day (an ISO instant) and the `HH:mm` window that prefill the date; read when the dialog opens. */
  slot?: RecordDialogCalendarSlot
}
