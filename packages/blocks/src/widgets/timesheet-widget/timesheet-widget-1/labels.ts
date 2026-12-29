import {
  defaultTimesheetTimeLabels,
  defaultTimesheetWeekLabels,
} from '../shared/labels'
import type { TimesheetWidget1Labels } from './types'

export const defaultTimesheetWidget1Labels: Omit<
  TimesheetWidget1Labels,
  'errorDescription' | 'retry'
> = {
  ...defaultTimesheetTimeLabels,
  ...defaultTimesheetWeekLabels,
  days: 'Days of the week',
  description: 'What are you working on?',
  emptyDay: 'No hours on this day',
  entryDuration: 'Duration of {entry}',
  errorTitle: 'Could not load the hours',
  loading: 'Loading the hours',
  ofTarget: 'of {target}',
  project: 'Project',
  removed: 'Entry removed',
  resume: 'Resume {entry}',
  undo: 'Undo',
  untitled: 'No description',
}
