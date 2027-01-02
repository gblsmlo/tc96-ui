import type { RecordProperty } from '../../../properties/lib/record-properties-schema'

export function badgeHasIcon(property: RecordProperty): boolean {
  switch (property.kind) {
    case 'date':
    case 'person':
      return true
    case 'select':
      return Boolean(
        property.options?.some((option) => option.icon || option.appearance),
      )
    default:
      return false
  }
}
