import type { PrimitiveTexts } from '@tc96/primitives/lib/locale'

export const primitives: PrimitiveTexts = {
  anchoredNotifications: 'Anchored notifications',
  clearSelection: 'Clear selection',
  close: 'Close',
  decrease: 'Decrease',
  increase: 'Increase',
  loading: 'Loading',
  next: 'Next',
  nextPage: 'Go to next page',
  notifications: 'Notifications',
  numberField: 'Number field',
  previous: 'Previous',
  previousPage: 'Go to previous page',
  remove: 'Remove',
  showOptions: 'Show options',
  suggestions: 'Suggestions',
  suggestionsAvailable: (count) =>
    `${count} suggestion${count === 1 ? '' : 's'} available. Use the up and down arrow keys to navigate.`,
}
