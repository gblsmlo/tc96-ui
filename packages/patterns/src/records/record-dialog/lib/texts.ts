import type { RecordPropertyIssue } from '../../../properties/lib/record-property-rules'
export { recordDialog as defaultRecordDialogTexts } from '@tc96/locales/en/patterns/record'

export interface RecordDialogDefaultTexts {
  issues: Readonly<Record<RecordPropertyIssue, string>>
}
