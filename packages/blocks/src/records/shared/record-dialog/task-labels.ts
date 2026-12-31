import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'

export const recordDialogTaskDisplayLabels = {
  people: {
    add: 'Add assignee',
    count: (count: number) =>
      `${count} ${count === 1 ? 'assignee' : 'assignees'}`,
  },
} satisfies RecordPropertyDisplayLabels

export function resolveRecordDialogTaskDisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = recordDialogTaskDisplayLabels
  return {
    date: labels?.date,
    people: { ...base.people, ...labels?.people },
    select: labels?.select,
    tags: labels?.tags,
    text: labels?.text,
  }
}
