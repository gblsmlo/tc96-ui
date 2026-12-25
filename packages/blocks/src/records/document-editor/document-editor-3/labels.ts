import type { DocumentEditor3Labels } from './types'

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`

export const defaultDocumentEditor3Labels: DocumentEditor3Labels = {
  acceptAll: 'Accept all',
  blocks: {
    blockquote: 'Quote',
    h2: 'Clause heading',
    h3: 'Subheading',
    ol: 'Numbered list',
    ul: 'Bulleted list',
  },
  cancel: 'Cancel',
  closeReview: 'Close review',
  confirmAcceptAll: 'Accept all',
  confirmAcceptAllDescription: (count) =>
    `${plural(count, 'change goes', 'changes go')} into the final text. You can still undo.`,
  confirmAcceptAllTitle: 'Accept all changes?',
  confirmRejectAll: 'Reject all',
  confirmRejectAllDescription: (count) =>
    `${plural(count, 'change is discarded', 'changes are discarded')} and the text goes back to the original. You can still undo.`,
  confirmRejectAllTitle: 'Reject all changes?',
  count: (count) => plural(count, 'change', 'changes'),
  document: 'Service agreement',
  exportFinal: 'Copy final text',
  exportHtml: 'Copy redline as HTML',
  exportOriginal: 'Copy original text',
  formatting: 'Contract formatting',
  next: 'Next change',
  openReview: 'Review changes',
  placeholder: "Type '/' for blocks",
  previous: 'Previous change',
  rejectAll: 'Reject all',
  review: {
    accept: 'Accept',
    acceptChange: (change) =>
      `Accept change by ${change.author.name}: ${change.after || change.before}`,
    empty: 'No changes to review.',
    kind: { delete: 'Deletion', insert: 'Insertion', replace: 'Replacement' },
    list: 'Contract changes',
    now: 'After',
    reject: 'Reject',
    rejectChange: (change) =>
      `Reject change by ${change.author.name}: ${change.after || change.before}`,
    was: 'Before',
  },
  reviewDescription: 'Accept or reject each change proposed to the contract.',
  reviewTitle: 'Review',
  slashMenu: 'Blocks',
  slashMenuEmpty: 'No blocks with that name',
  viewAll: 'All markup',
  viewFinal: 'Final',
  viewOriginal: 'Original',
  views: 'Version shown',
}
