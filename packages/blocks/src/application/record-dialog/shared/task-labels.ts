import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { defaultPropertyLabels } from '@tc96/patterns/properties/core'

export const recordDialogTaskDisplayLabels = {
  date: defaultPropertyLabels.date,
  people: {
    ...defaultPropertyLabels.people,
    add: 'Add assignee',
    count: (count: number) =>
      `${count} ${count === 1 ? 'assignee' : 'assignees'}`,
  },
  select: defaultPropertyLabels.select,
  tags: defaultPropertyLabels.tags,
  text: defaultPropertyLabels.text,
} satisfies RecordPropertyDisplayLabels

export function resolveRecordDialogTaskDisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = recordDialogTaskDisplayLabels
  return {
    date: { ...base.date, ...labels?.date },
    people: { ...base.people, ...labels?.people },
    select: { ...base.select, ...labels?.select },
    tags: { ...base.tags, ...labels?.tags },
    text: { ...base.text, ...labels?.text },
  }
}
