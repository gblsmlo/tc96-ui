import { defaultTimesheetTimeLabels } from '../shared/labels'
import type { TimesheetWidget3Labels } from './types'

export const defaultTimesheetWidget3Labels: TimesheetWidget3Labels = {
  ...defaultTimesheetTimeLabels,
  errorTitle: 'Could not load the time',
  loading: 'Loading the time',
  ofEstimate: 'of {estimate} estimated',
  progress: 'Time against the estimate',
}
