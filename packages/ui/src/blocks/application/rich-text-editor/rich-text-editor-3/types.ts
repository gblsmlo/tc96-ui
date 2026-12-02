import type { RichTextValue } from '@tc96/ui/patterns/rich-text-editor'
import type { ReactNode } from 'react'
import type {
  SuggestionAuthor,
  SuggestionChange,
  SuggestionReviewLabels,
  SuggestionView,
} from '../shared/suggestions'

export type RichTextEditor3Author = SuggestionAuthor

export type RichTextEditor3Change = SuggestionChange

export type RichTextEditor3ExportFormat =
  | 'final-text'
  | 'original-text'
  | 'redline-html'

export type RichTextEditor3Decision =
  | { action: 'accept' | 'reject'; change: RichTextEditor3Change }
  | { action: 'accept-all' | 'reject-all'; changes: RichTextEditor3Change[] }

export interface RichTextEditor3Labels {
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

export interface RichTextEditor3NavbarContext {
  count: number
  menuItems: ReactNode
  status: ReactNode
  view: SuggestionView
}

export interface RichTextEditor3Props {
  /** Who the changes you type are stamped with. */
  author: RichTextEditor3Author
  /**
   * The people the change cards can be attributed to; used to resolve names.
   */
  authors?: readonly RichTextEditor3Author[]
  /** Merged into the root classes. */
  className?: string
  /** The initial document, including any changes made by other people. */
  defaultValue: RichTextValue
  /** Formats the time of a change; defaults to a numeric date and time. */
  formatTime?: (date: Date) => string
  /** Overrides the texts of the block. */
  labels?: Partial<RichTextEditor3Labels>
  /**
   * A node, or a function receiving the context, rendered above the page; the block never renders its own navbar.
   */
  navbar?: ReactNode | ((context: RichTextEditor3NavbarContext) => ReactNode)
  /** Called with the document after every edit. */
  onChange?: (value: RichTextValue) => void
  /** Called with each accept or reject decision, one change or all of them. */
  onDecision?: (decision: RichTextEditor3Decision) => void
  /**
   * Called with the export format and its content when an export action is chosen.
   */
  onExport?: (format: RichTextEditor3ExportFormat, content: string) => void
}
