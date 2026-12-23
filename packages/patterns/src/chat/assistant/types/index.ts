import type { ReactNode } from 'react'
import type {
  AssistantLabels,
  AssistantMessage,
  AssistantPlacement,
  AssistantSuggestion,
} from '../core'

/** Props of `AssistantPanel`. */
export interface AssistantPanelProps {
  /** Shows the `Beta` badge in the header; `false` hides it. */
  badge?: boolean
  /** Extra classes for the root element. */
  className?: string
  /** Text under the greeting in the empty state. */
  description?: ReactNode
  /** Line under the composer; replaces the default warning. */
  disclaimer?: ReactNode
  /** Enlarges a floating panel; a docked panel ignores it. */
  expanded?: boolean
  /** Heading of the empty state. */
  greeting?: ReactNode
  /** Overrides the default English texts and accessible names. */
  labels?: Partial<AssistantLabels>
  /** The conversation; an empty list shows the empty state. */
  messages: readonly AssistantMessage[]
  /** Adds the attach button to the composer. */
  onAttach?: () => void
  /** Adds the button that ends the conversation. */
  onEnd?: () => void
  /** Adds the expand or minimize button and receives the next value. */
  onExpandedChange?: (expanded: boolean) => void
  /** Adds the history button. */
  onHistory?: () => void
  /** Adds the new conversation button. */
  onNewChat?: () => void
  /** Adds a retry button to an errored assistant message. */
  onRetry?: (messageId: string) => void
  /** Receives the trimmed draft when the user sends. */
  onSend: (text: string) => void
  /** Receives the suggestion the user picked. */
  onSuggestion?: (suggestion: AssistantSuggestion) => void
  /** Placeholder of the composer. */
  placeholder?: string
  /** `floating` sits over the corner of its container; `docked` fills it. */
  placement?: AssistantPlacement
  /** Questions the empty state offers. */
  suggestions?: readonly AssistantSuggestion[]
  /** Shows the typing indicator after the last message. */
  typing?: boolean
}

/** Props of `AssistantSuggestions`. */
export interface AssistantSuggestionsProps {
  /** Extra classes for the root element. */
  className?: string
  /** Overrides for the texts; inside `AssistantPanel`, over the ones of the panel. */
  labels?: Partial<AssistantLabels>
  /** Receives the suggestion the user picked. */
  onSuggestion?: (suggestion: AssistantSuggestion) => void
  /** Questions to offer. */
  suggestions: readonly AssistantSuggestion[]
}

/** Props of `AssistantComposer`. */
export interface AssistantComposerProps {
  /** Extra classes for the root element. */
  className?: string
  /** Overrides for the texts; inside `AssistantPanel`, over the ones of the panel. */
  labels?: Partial<AssistantLabels>
  /** Adds the attach button to the composer. */
  onAttach?: () => void
  /** Receives the trimmed draft when the user sends. */
  onSend: (text: string) => void
  /** Placeholder of the composer. */
  placeholder?: string
}
