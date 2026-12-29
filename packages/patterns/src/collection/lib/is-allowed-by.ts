import type { CollectionActionInput, CollectionWhen } from '../types/definition'
import { hasMark, isMarkAction } from './record-marks'

export function isAllowedBy(
  when: CollectionWhen | undefined,
  record: object,
): boolean {
  if (when === undefined) return true
  const fields = record as Readonly<Record<string, unknown>>
  return Object.entries(when).every(
    ([field, value]) => fields[field] !== !value,
  )
}

/** Whether an action applies to a record: it passes the `when` of the action and, for a mark, the action would change it. */
export function appliesTo(
  action: CollectionActionInput,
  record: object,
): boolean {
  return (
    isAllowedBy(action.when, record) &&
    (!isMarkAction(action) ||
      hasMark(action.mark, record) === action.mark.value)
  )
}
