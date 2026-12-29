import { defaultTimesheetWeekLabels } from '../shared/labels'
import type { TimesheetWidget2Labels } from './types'

export const defaultTimesheetWidget2Labels: Omit<
  TimesheetWidget2Labels,
  'errorDescription' | 'retry'
> = {
  ...defaultTimesheetWeekLabels,
  activity: 'Activity',
  addActivity: 'Add activity',
  cell: '{activity}, {day}',
  dayTotal: 'Total of the day',
  emptyWeek: 'No activity in this week',
  errorTitle: 'Could not load the week',
  fill: 'Fill from last week',
  loading: 'Loading the week',
  reopen: 'Reopen',
  submit: 'Submit week',
  submitted: 'Submitted',
  total: 'Total',
}
