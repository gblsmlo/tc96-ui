import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import type { FinanceRecordDialogOption } from './types'

export type FinanceRecordDraftValue =
  | string
  | number
  | boolean
  | null
  | readonly File[]

export type FinanceRecordDraft = Record<string, FinanceRecordDraftValue>

export interface FinanceRecordFormat {
  currency: string
  locale: string
  timeZone?: string
  today?: string
}

export type FinanceRecordCatalogs = Readonly<Record<string, readonly unknown[]>>

export function toPropertyOptions(
  options: readonly FinanceRecordDialogOption[] | undefined,
): readonly PropertyOption[] {
  return (options ?? []).map(({ id, label }) => ({ label, value: id }))
}

export function isFilled(draft: FinanceRecordDraft, id: string) {
  const value = draft[id]
  if (typeof value === 'boolean' || typeof value === 'number') return true
  if (typeof value === 'string') return value.trim() !== ''
  if (Array.isArray(value)) return value.length > 0
  return value !== null && value !== undefined
}
