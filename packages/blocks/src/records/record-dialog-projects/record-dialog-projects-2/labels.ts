import type { RecordDialogProjects2Labels } from './types'

export const defaultRecordDialogProjects2Labels: RecordDialogProjects2Labels = {
  affected: 'Moves together',
  current: 'Today the plan says {date}',
  earlier: { one: '{count} day earlier', other: '{count} days earlier' },
  later: { one: '{count} day later', other: '{count} days later' },
  moves: {
    one: 'The date already moved {count} time',
    other: 'The date already moved {count} times',
  },
  result: 'What changes',
  same: 'Choose a date other than the one of the plan.',
}
