import type { TimesheetTimeLabels, TimesheetWeekLabels } from './types'

export const defaultTimesheetTimeLabels: TimesheetTimeLabels = {
  duration: 'Duration',
  durationError: 'Write the duration as 1:30, 1h30, 90min or 1.5.',
  elapsed: 'Running time',
  log: 'Log',
  start: 'Start',
  stop: 'Stop',
}

export const defaultTimesheetWeekLabels: TimesheetWeekLabels = {
  nextWeek: 'Next week',
  previousWeek: 'Previous week',
  reopen: 'Reopen',
  submit: 'Submit week',
  submitted: 'Submitted',
}
