import type { RecordPropertiesLabels } from './types'

export const defaultRecordPropertiesLabels: RecordPropertiesLabels = {
  loadingValue: (label) => `Loading ${label}`,
}

export function resolveRecordPropertiesLabels(
  labels?: Partial<RecordPropertiesLabels>,
): RecordPropertiesLabels {
  return { ...defaultRecordPropertiesLabels, ...labels }
}
