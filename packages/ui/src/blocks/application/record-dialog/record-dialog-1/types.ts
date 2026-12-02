import type {
  PeoplePropertyLabels,
  PropertyOption,
  SchedulePropertyLabels,
  TextPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'

export interface RecordDialog1Slot {
  date: string
  end: string
  start: string
}

export type RecordDialog1Availability = 'busy' | 'free'
export type RecordDialog1Calendar = 'appointments' | 'sales' | 'personal'
export type RecordDialog1Type = 'meeting' | 'video' | 'call'

export interface RecordDialog1Values {
  allDay: boolean
  availability: RecordDialog1Availability
  calendar: RecordDialog1Calendar
  description: string
  end: string
  frequency: string | null
  guests: readonly string[]
  link: string
  location: string
  phones: readonly string[]
  reminderMinutes: readonly number[]
  start: string
  title: string
  type: RecordDialog1Type
  until: string | null
}

export type RecordDialog1Person = PersonPropertyOption

export interface RecordDialog1Labels {
  availability: string
  availabilityBusy: string
  availabilityFree: string
  calendar: string
  calendarAppointments: string
  calendarPersonal: string
  calendarSales: string
  cancel: string
  createMore: string
  date: string
  description: string
  descriptionPlaceholder: string
  endBeforeStart: string
  guests: string
  guestsPlaceholder: string
  link: string
  linkFallback: string
  location: string
  locationFallback: string
  missingTime: string
  peoplePicker: PeoplePropertyLabels
  phone: string
  phonePlaceholder: string
  saveFailed: string
  schedule: Partial<SchedulePropertyLabels>
  submit: string
  submitting: string
  text: Partial<TextPropertyLabels>
  title: string
  titleAncestor: string
  titleCall: string
  titleMeeting: string
  titlePlaceholder: string
  titleVideo: string
  type: string
  typeCall: string
  typeMeeting: string
  typeVideo: string
}

export interface RecordDialog1Props {
  /** Options of the availability picker. */
  availabilityOptions?: readonly PropertyOption[]
  /** Options of the calendar picker. */
  calendarOptions?: readonly PropertyOption[]
  /** Class names merged into the dialog popup. */
  className?: string
  /** Overrides for the visible texts, merged over the defaults. */
  labels?: Partial<RecordDialog1Labels>
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** Called with the values when the user submits; the app saves them. */
  onCreate: (values: RecordDialog1Values) => void | Promise<void>
  /** Called when the dialog asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Whether the dialog is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordDialog1Person[]
  /** The day (an ISO instant) and the `HH:mm` window that prefill the date row; read when the dialog mounts and when it closes. */
  slot?: RecordDialog1Slot
  /** IANA time zone that formats dates; defaults to the viewer zone. */
  timeZone?: string
  /** Options of the type picker. */
  typeOptions?: readonly PropertyOption[]
}
