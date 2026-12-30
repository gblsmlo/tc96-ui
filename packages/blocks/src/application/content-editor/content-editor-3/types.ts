import type {
  RichTextContentLabels,
  RichTextValue,
} from '@tc96/patterns/rich-text-editor'
import type {
  SuggestionAuthor,
  SuggestionChange,
  SuggestionReviewLabels,
  SuggestionView,
} from '../shared/suggestions'

export type ContentEditor3Author = SuggestionAuthor

export type ContentEditor3Change = SuggestionChange

export type ContentEditor3ExportFormat =
  'final-text' | 'original-text' | 'redline-html'

export type ContentEditor3Decision =
  | { action: 'accept' | 'reject'; change: ContentEditor3Change }
  | { action: 'accept-all' | 'reject-all'; changes: ContentEditor3Change[] }

export interface ContentEditor3Labels {
  /** Texts of the to-do checkbox and of the table resize handle; each one defaults to English. */
  content?: Partial<RichTextContentLabels>
  acceptAll: string
  blocks: Record<'blockquote' | 'h2' | 'h3' | 'ol' | 'ul', string>
  cancel: string
  closeReview: string
  confirmAcceptAll: string
  confirmAcceptAllDescription: (count: number) => string
  confirmAcceptAllTitle: string
  confirmRejectAll: string
  confirmRejectAllDescription: (count: number) => string
  confirmRejectAllTitle: string
  count: (count: number) => string
  document: string
  exportFinal: string
  exportHtml: string
  exportOriginal: string
  formatting: string
  next: string
  openReview: string
  placeholder: string
  previous: string
  rejectAll: string
  review: SuggestionReviewLabels
  reviewDescription: string
  reviewTitle: string
  slashMenu: string
  slashMenuEmpty: string
  viewAll: string
  viewFinal: string
  viewOriginal: string
  views: string
}

export interface ContentEditor3Props {
  /** Who the changes you type are stamped with. */
  author: ContentEditor3Author
  /**
   * The people the change cards can be attributed to; used to resolve names.
   */
  authors?: readonly ContentEditor3Author[]
  /** Merged into the root classes. */
  className?: string
  /** The initial document, including any changes made by other people. */
  defaultValue: RichTextValue
  /** Formats the time of a change; defaults to a numeric date and time. */
  formatTime?: (date: Date) => string
  /** BCP 47 locale of the dates and times. Defaults to `en-US`. */
  locale?: string
  /** Overrides the texts of the block. */
  labels?: Partial<ContentEditor3Labels>
  /** Called with the document after every edit. */
  onChange?: (value: RichTextValue) => void
  /** Called with each accept or reject decision, one change or all of them. */
  onDecision?: (decision: ContentEditor3Decision) => void
  /**
   * Called with the export format and its content when an export action is chosen.
   */
  onExport?: (format: ContentEditor3ExportFormat, content: string) => void
}
