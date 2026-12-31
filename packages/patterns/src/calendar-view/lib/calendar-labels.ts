export { calendarView as defaultCalendarViewLabels } from '@tc96/locales/en/patterns/calendar-view'
/** Texts of `CalendarView`. */
export interface CalendarViewLabels {
  /** Name of the all-day strip of the time grid. */
  allDay: string
  /** Accessible name of a record that can be dragged. */
  moveRecord: (label: string) => string
  /** Accessible name of the day title in the "+N" popover, which opens the day. */
  showAll: (count: number, day: string) => string
  /** Accessible name of the "+N" button of a full day. */
  showMore: (count: number, day: string) => string
}
