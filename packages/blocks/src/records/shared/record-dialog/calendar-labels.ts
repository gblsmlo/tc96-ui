import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'

export const recordDialogCalendarMessages = {
  endBeforeStart: 'The end time must be after the start time.',
  missingTime: 'Choose a start and an end time.',
} as const

export const recordDialogCalendarDisplayLabels = {
  people: {
    add: 'Add guest',
    count: (count: number) => `${count} ${count === 1 ? 'guest' : 'guests'}`,
  },
} satisfies RecordPropertyDisplayLabels

export function resolveRecordDialogCalendarDisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = recordDialogCalendarDisplayLabels
  return {
    date: labels?.date,
    people: { ...base.people, ...labels?.people },
    schedule: labels?.schedule,
    select: labels?.select,
    tags: labels?.tags,
    text: labels?.text,
  }
}

export type RecordDialogCalendarLabels = Record<
  keyof typeof recordDialogCalendarMessages,
  string
>
