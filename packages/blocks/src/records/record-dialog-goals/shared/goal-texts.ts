/** The texts every goal schema carries, merged into its `texts`. */
export const goalDialogTexts = {
  cancel: 'Cancel',
  close: 'Close',
  issues: {
    invalid: 'Invalid amount.',
    range: 'The amount must be greater than zero.',
    required: 'Fill in this field.',
  },
  saveFailed: 'Could not save the goal.',
} as const

/** The amount format a goal dialog writes, from the currency and the locale of the screen. */
export const goalAmountFormat = (currency: string, locale: string) => ({
  currency,
  locale,
  maximumFractionDigits: 0,
  style: 'currency' as const,
})
