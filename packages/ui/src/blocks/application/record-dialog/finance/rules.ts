import { financeRecordDayOf } from './calendar-day'
import type {
  FinanceRecordDialogFormDefinition,
  FinanceRecordDialogRow,
} from './contexts/definition'
import { type FinanceRecordDraft, isFilled } from './options'
import type { FinanceRecordDialogIssue } from './types'

export const isFinanceRecordRowVisible = (
  row: FinanceRecordDialogRow,
  draft: FinanceRecordDraft,
) =>
  (!row.visibleWith || isFilled(draft, row.visibleWith)) &&
  (!row.visible || row.visible(draft))

export const financeRecordRows = (
  definition: FinanceRecordDialogFormDefinition,
  draft: FinanceRecordDraft,
) => definition.rows.filter((row) => isFinanceRecordRowVisible(row, draft))

export function financeRecordRowIssue(
  definition: FinanceRecordDialogFormDefinition,
  row: FinanceRecordDialogRow,
  draft: FinanceRecordDraft,
  today: string | undefined,
): FinanceRecordDialogIssue | null {
  const value = draft[row.id]
  if (typeof value === 'number') {
    if (!Number.isSafeInteger(value))
      return row.control === 'integer' ? 'installments' : 'invalid'
    if (row.control === 'money' && row.min !== undefined && value < row.min)
      return 'notPositive'
    if (row.min !== undefined && value < row.min) return 'range'
    if (row.max !== undefined && value > row.max) return 'range'
  }
  if (row.digits !== undefined && typeof value === 'string' && value !== '') {
    if (!new RegExp(`^\\d{${row.digits}}$`).test(value)) return 'digits'
  }
  if (row.maxToday && today && typeof value === 'string') {
    const day = financeRecordDayOf(value)
    const limit = financeRecordDayOf(today)
    if (day && limit && day > limit) return 'future'
  }
  const [first, second] = definition.differ ?? []
  if (
    row.id === second &&
    isFilled(draft, second) &&
    draft[first as string] === value
  )
    return 'sameAccount'
  return null
}

export function canSubmitFinanceRecord(
  definition: FinanceRecordDialogFormDefinition,
  draft: FinanceRecordDraft,
  today?: string,
) {
  if (
    definition.headline !== false &&
    !definition.headlineOptional &&
    !isFilled(draft, 'title')
  )
    return false
  const valid = financeRecordRows(definition, draft).every(
    (row) =>
      (!row.required || isFilled(draft, row.id)) &&
      financeRecordRowIssue(definition, row, draft, today) === null,
  )
  if (!valid) return false
  return (
    !definition.anchor || definition.anchor.some((id) => isFilled(draft, id))
  )
}

export function financeRecordReader(
  definition: FinanceRecordDialogFormDefinition,
  draft: FinanceRecordDraft,
) {
  const visible = new Set<string>(
    financeRecordRows(definition, draft).map(({ id }) => id),
  )
  const value = (id: string) => (visible.has(id) ? draft[id] : null)

  return {
    files: (id: string): readonly File[] => {
      const files = value(id)
      return Array.isArray(files) ? (files as readonly File[]) : []
    },
    flag: (id: string) => value(id) === true,
    number: (id: string) => {
      const found = value(id)
      return typeof found === 'number' && Number.isSafeInteger(found)
        ? found
        : null
    },
    text: (id: string) => {
      const found = value(id)
      return typeof found === 'string' && found.trim() !== ''
        ? found.trim()
        : null
    },
  }
}
