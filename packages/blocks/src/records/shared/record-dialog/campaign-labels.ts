import type { RecordDialogTexts } from '@tc96/patterns/records/record-dialog/core'

export const campaignRecordDialogCommonTexts = {
  cancel: 'Cancel',
  close: 'Close',
  emptyValue: 'No {property}',
  issues: {
    invalid: 'Invalid amount.',
    pattern: 'Check the format of this field.',
    range: 'The amount must be greater than zero.',
    required: 'Fill in this field.',
  },
  next: 'Next',
  previous: 'Back',
  saveFailed: 'Could not save.',
  stepCount: '{current} of {total}',
  submitting: 'Saving…',
} as const satisfies Partial<RecordDialogTexts>

export const campaignRecordDialogSteps = {
  budget: 'Period and budget',
  destination: 'Destination',
  identity: 'Identification',
} as const

export interface CampaignPeriodRecordDialogLabels {
  /** Message under an end that comes before the start. */
  endBeforeStart: string
}

export const defaultCampaignPeriodRecordDialogLabels: CampaignPeriodRecordDialogLabels =
  { endBeforeStart: 'The end comes before the start.' }
