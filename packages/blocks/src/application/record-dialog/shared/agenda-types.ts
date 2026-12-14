import type { PersonPropertyOption } from '@tc96/patterns/properties/display/person/person-option-content'
import type {
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/record-dialog/core'
import type {
  EventAvailability,
  EventCalendar,
  EventType,
} from '@tc96/primitives/lib/vocabulary'
import type { AgendaRecordDialogSchema } from './agenda-schema-ui'

export interface RecordDialogAgendaSlot {
  date: string
  end: string
  start: string
}

export type RecordDialogAgendaPerson = PersonPropertyOption

export type RecordDialogAgendaFormValues =
  RecordDialogValue<AgendaRecordDialogSchema>

export interface RecordDialogAgendaValues {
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

export interface RecordDialogAgendaProps
  extends Omit<
    RecordDialogFormProps<AgendaRecordDialogSchema>,
    | 'defaultValues'
    | 'icons'
    | 'layout'
    | 'onCreate'
    | 'options'
    | 'schema'
    | 'variant'
  > {
  /** Called with the values when the user submits; the app saves them. A rejection shows its message in the dialog. */
  onCreate: (values: RecordDialogAgendaValues) => void | Promise<void>
  /** People offered by the guests picker. */
  people: readonly RecordDialogAgendaPerson[]
  /** The day (an ISO instant) and the `HH:mm` window that prefill the date; read when the dialog opens. */
  slot?: RecordDialogAgendaSlot
}
