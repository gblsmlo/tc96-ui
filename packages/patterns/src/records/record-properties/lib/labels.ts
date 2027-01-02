import type { RecordPropertiesLabels } from '../core'
import { recordProperties as defaultRecordPropertiesLabels } from '@tc96/locales/en/patterns/record'
export { defaultRecordPropertiesLabels }

export function resolveRecordPropertiesLabels(
  labels?: Partial<RecordPropertiesLabels>,
): RecordPropertiesLabels {
  return { ...defaultRecordPropertiesLabels, ...labels }
}
