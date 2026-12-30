import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import type { RecordPropertiesLabels } from '@tc96/patterns/record-properties/core'

export const defaultRecordPropertiesLocale = 'en-US'

export const recordPropertiesLabels: RecordPropertiesLabels = {
  loadingValue: (label) => `Loading ${label}`,
}

/** The texts inside a value: the ones of the properties pattern, in English, but for a text with no value. */
export function resolveRecordPropertiesDisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  return { ...labels, text: { fallback: 'Not provided', ...labels?.text } }
}
