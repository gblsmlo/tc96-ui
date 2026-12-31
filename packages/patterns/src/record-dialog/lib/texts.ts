import type { RecordPropertyIssue } from '../../properties/lib/record-property-rules'

export interface RecordDialogDefaultTexts {
  issues: Readonly<Record<RecordPropertyIssue, string>>
}

export const defaultRecordDialogTexts: RecordDialogDefaultTexts = {
  issues: {
    future: 'Choose a day up to today.',
    invalid: 'Enter a valid value.',
    pattern: 'The format is not valid.',
    range: 'The value is out of range.',
    required: 'Fill in this field.',
  },
}
