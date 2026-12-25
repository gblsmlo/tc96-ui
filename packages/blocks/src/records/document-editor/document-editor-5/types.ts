import type {
  RichTextContentLabels,
  RichTextValue,
} from '@tc96/patterns/rich-text-editor'
import type {
  SuggestionAuthor,
  SuggestionChange,
  SuggestionReviewLabels,
} from '../shared/suggestions'
import type { DocumentEditor5PlannerData } from './planner-data'

export type DocumentEditor5Author = SuggestionAuthor

export type DocumentEditor5Change = SuggestionChange

export type DocumentEditor5Task =
  'checklist' | 'owners' | 'questions' | 'spelling' | 'summary' | 'tighten'

export type DocumentEditor5StepKind =
  'editing' | 'planning' | 'reading' | 'reviewing'

export interface DocumentEditor5Step {
  id: string
  kind: DocumentEditor5StepKind
  text: string
}

export type DocumentEditor5Edit =
  | { find: string; text: string; type: 'replace' }
  | { after: string; text: string; type: 'insert' }
  | {
      after?: string
      block: 'action_item' | 'p'
      text: string
      type: 'add-block'
    }

export type DocumentEditor5FindingKind = 'owner' | 'question' | 'tbd'

export interface DocumentEditor5Finding {
  id: string
  kind: DocumentEditor5FindingKind
  quote: string
  text: string
}

export interface DocumentEditor5Plan {
  edits: readonly DocumentEditor5Edit[]
  findings: readonly DocumentEditor5Finding[]
  steps: readonly DocumentEditor5Step[]
}

export type DocumentEditor5PlanEvent =
  | { edit: DocumentEditor5Edit; type: 'edit' }
  | { finding: DocumentEditor5Finding; type: 'finding' }
  | { step: DocumentEditor5Step; type: 'step' }

export interface DocumentEditor5Request {
  selection: string | null
  signal: AbortSignal
  task: DocumentEditor5Task
  text: string
}

export type DocumentEditor5Planner = (
  request: DocumentEditor5Request,
) =>
  | AsyncIterable<DocumentEditor5PlanEvent>
  | Promise<DocumentEditor5Plan>
  | DocumentEditor5Plan

export type DocumentEditor5Decision =
  | { action: 'accept' | 'reject'; change: DocumentEditor5Change }
  | { action: 'accept-all' | 'reject-all'; changes: DocumentEditor5Change[] }

export interface DocumentEditor5Labels {
  /** Texts of the to-do checkbox and of the table resize handle; each one defaults to English. */
  content?: Partial<RichTextContentLabels>
  acceptAll: string
  assistant: string
  bubble: string
  bubbleAsk: string
  bubbleSpelling: string
  bubbleSummary: string
  clearPassage: string
  collapse: string
  conversation: string
  dock: string
  done: (edits: number, findings: number) => string
  emptyDescription: string
  emptyTitle: string
  failed: string
  fallback: (request: string) => string
  findingKinds: Record<DocumentEditor5FindingKind, string>
  findings: string
  findingsEmpty: string
  goTo: string
  goToFinding: (finding: DocumentEditor5Finding) => string
  jump: string
  next: string
  passage: (text: string) => string
  pending: (count: number) => string
  position: (current: number, total: number) => string
  previous: string
  rejectAll: string
  request: string
  requestPlaceholder: string
  review: SuggestionReviewLabels
  reviewTitle: string
  running: (task: string) => string
  send: string
  steps: string
  stop: string
  stopped: (edits: number) => string
  tasks: Record<DocumentEditor5Task, string>
  taskMenu: string
  tasksGroup: string
  typing: string
  undo: string
  document: string
}

export interface DocumentEditor5Props {
  /**
   * Who your own typing is stamped with; the assistant is always a separate author.
   */
  author: DocumentEditor5Author
  /** Merged into the root classes. */
  className?: string
  /**
   * The initial document; the editor owns it afterwards and reports changes through `onChange`.
   */
  defaultValue: RichTextValue
  /** Formats the time of a change; defaults to a numeric date and time. */
  formatTime?: (date: Date) => string
  /** BCP 47 locale of the dates and times. Defaults to `en-US`. */
  locale?: string
  /** Overrides the texts of the block. */
  labels?: Partial<DocumentEditor5Labels>
  /** Called with the document after every edit. */
  onChange?: (value: RichTextValue) => void
  /** Called with each accept or reject decision, one change or all of them. */
  onDecision?: (decision: DocumentEditor5Decision) => void
  /**
   * Turns a request into a plan or a stream of events; the default is a built-in local planner. Plug a model in here.
   */
  planner?: DocumentEditor5Planner
  /** Words and texts of the built-in planner; replace them for a document in another language. */
  plannerData?: DocumentEditor5PlannerData
  /** Milliseconds between steps and edits; `0` runs at once. */
  stepDelay?: number
}
