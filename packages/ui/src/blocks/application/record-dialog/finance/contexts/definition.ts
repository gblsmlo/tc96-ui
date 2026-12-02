import type { FinanceRecordDraft } from '../options'
import type { FinanceRecordDialogFieldLabelId } from '../types'

export type FinanceRecordDialogControl =
  | 'date'
  | 'files'
  | 'integer'
  | 'money'
  | 'person'
  | 'select'
  | 'text'
  | 'toggle'

export interface FinanceRecordDialogRow {
  alternateLabel?: {
    id: FinanceRecordDialogFieldLabelId
    when: (draft: FinanceRecordDraft) => boolean
  }
  catalog?: string
  control: FinanceRecordDialogControl
  digits?: number
  id: string
  labelId?: FinanceRecordDialogFieldLabelId
  max?: number
  maxToday?: boolean
  min?: number
  required?: boolean
  visible?: (draft: FinanceRecordDraft) => boolean
  visibleWith?: string
}

export interface FinanceRecordDialogFormDefinition {
  anchor?: readonly string[]
  differ?: readonly [string, string]
  headline?: boolean
  headlineOptional?: boolean
  rows: readonly FinanceRecordDialogRow[]
}
