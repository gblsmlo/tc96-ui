import type {
  RichTextContentLabels,
  RichTextValue,
} from '@tc96/patterns/rich-text-editor'
import type {
  SuggestionAuthor,
  SuggestionChange,
  SuggestionReviewLabels,
} from '../shared/suggestions'
import type { RichTextEditor5PlannerData } from './planner-data'

export type RichTextEditor5Author = SuggestionAuthor

export type RichTextEditor5Change = SuggestionChange

export type RichTextEditor5Task =
  'checklist' | 'owners' | 'questions' | 'spelling' | 'summary' | 'tighten'

export type RichTextEditor5StepKind =
  'editing' | 'planning' | 'reading' | 'reviewing'

export interface RichTextEditor5Step {
  id: string
  kind: RichTextEditor5StepKind
  text: string
}

export type RichTextEditor5Edit =
  | { find: string; text: string; type: 'replace' }
  | { after: string; text: string; type: 'insert' }
  | {
      after?: string
      block: 'action_item' | 'p'
      text: string
      type: 'add-block'
    }

export type RichTextEditor5FindingKind = 'owner' | 'question' | 'tbd'

export interface RichTextEditor5Finding {
  id: string
  kind: RichTextEditor5FindingKind
  quote: string
  text: string
}

export interface RichTextEditor5Plan {
  edits: readonly RichTextEditor5Edit[]
  findings: readonly RichTextEditor5Finding[]
  steps: readonly RichTextEditor5Step[]
}

export type RichTextEditor5PlanEvent =
  | { edit: RichTextEditor5Edit; type: 'edit' }
  | { finding: RichTextEditor5Finding; type: 'finding' }
  | { step: RichTextEditor5Step; type: 'step' }

export interface RichTextEditor5Request {
  selection: string | null
  signal: AbortSignal
  task: RichTextEditor5Task
  text: string
}

export type RichTextEditor5Planner = (
  request: RichTextEditor5Request,
) =>
  | AsyncIterable<RichTextEditor5PlanEvent>
  | Promise<RichTextEditor5Plan>
  | RichTextEditor5Plan

export type RichTextEditor5Decision =
  | { action: 'accept' | 'reject'; change: RichTextEditor5Change }
  | { action: 'accept-all' | 'reject-all'; changes: RichTextEditor5Change[] }

export interface RichTextEditor5Labels {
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
  findingKinds: Record<RichTextEditor5FindingKind, string>
  findings: string
  findingsEmpty: string
  goTo: string
  goToFinding: (finding: RichTextEditor5Finding) => string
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
  tasks: Record<RichTextEditor5Task, string>
  taskMenu: string
  tasksGroup: string
  typing: string
  undo: string
  document: string
}

export interface RichTextEditor5Props {
  /**
   * Who your own typing is stamped with; the assistant is always a separate author.
   */
  author: RichTextEditor5Author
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
  labels?: Partial<RichTextEditor5Labels>
  /** Called with the document after every edit. */
  onChange?: (value: RichTextValue) => void
  /** Called with each accept or reject decision, one change or all of them. */
  onDecision?: (decision: RichTextEditor5Decision) => void
  /**
   * Turns a request into a plan or a stream of events; the default is a built-in local planner. Plug a model in here.
   */
  planner?: RichTextEditor5Planner
  /** Words and texts of the built-in planner; replace them for a document in another language. */
  plannerData?: RichTextEditor5PlannerData
  /** Milliseconds between steps and edits; `0` runs at once. */
  stepDelay?: number
}
