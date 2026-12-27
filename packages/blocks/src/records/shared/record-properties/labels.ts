import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import type { RecordPropertiesLabels } from '@tc96/patterns/record-properties/core'

export const defaultRecordPropertiesLocale = 'en-US'

export const recordPropertiesLabels: RecordPropertiesLabels = {
  loadingValue: (label) => `Loading ${label}`,
}

export const recordPropertiesDisplayLabels = {
  date: { clear: 'Clear date', fallback: 'No date' },
  files: {
    add: 'Attach file',
    remove: (name: string) => `Remove ${name}`,
  },
  people: {
    add: 'Add person',
    count: (count: number) => `${count} ${count === 1 ? 'person' : 'people'}`,
    empty: 'No people found.',
    loading: 'Loading people…',
    remove: 'Remove',
  },
  select: { emptyOption: 'None', fallback: '—' },
  tags: {
    add: 'Add tag',
    count: (count: number) => `${count} ${count === 1 ? 'tag' : 'tags'}`,
    empty: 'No tags found.',
    loading: 'Loading tags…',
    remove: 'Remove tag',
  },
  text: { copy: 'Copy', fallback: 'Not provided' },
} satisfies Required<
  Omit<RecordPropertyDisplayLabels, 'email' | 'phone' | 'schedule'>
>

export function resolveRecordPropertiesDisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = recordPropertiesDisplayLabels
  return {
    ...labels,
    date: { ...base.date, ...labels?.date },
    files: { ...base.files, ...labels?.files },
    people: { ...base.people, ...labels?.people },
    select: { ...base.select, ...labels?.select },
    tags: { ...base.tags, ...labels?.tags },
    text: { ...base.text, ...labels?.text },
  }
}
