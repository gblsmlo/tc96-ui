import {
  type AssistantMessage,
  AssistantPanel,
  type AssistantPlacement,
  type AssistantSuggestion,
} from '@tc96/patterns'
import { assistantPanelPtBr } from './fixtures/assistant-texts.ts'
import {
  assistantSuggestions,
  failedMessages,
  messages,
} from './assistant-fixtures'

const messageSets = {
  conversation: messages,
  empty: [],
  failed: failedMessages,
} satisfies Record<string, readonly AssistantMessage[]>

export interface AssistantStoryArgs {
  attach: boolean
  badge: boolean
  description: string
  disclaimer: string
  end: boolean
  expandToggle: boolean
  expanded: boolean
  greeting: string
  history: boolean
  messages: keyof typeof messageSets
  newChat: boolean
  placeholder: string
  placement: AssistantPlacement
  retry: boolean
  suggestions: boolean
  title: string
  typing: boolean
  onAttach?: () => void
  onEnd?: () => void
  onExpandedChange?: (expanded: boolean) => void
  onHistory?: () => void
  onNewChat?: () => void
  onRetry?: (messageId: string) => void
  onSend?: (text: string) => void
  onSuggestion?: (suggestion: AssistantSuggestion) => void
}

export const assistantArgs: AssistantStoryArgs = {
  attach: true,
  badge: true,
  description: 'Li o fluxo, a última execução e o que você anexar.',
  disclaimer: assistantPanelPtBr.disclaimer,
  end: true,
  expandToggle: true,
  expanded: false,
  greeting: 'Oi, Gabriel',
  history: true,
  messages: 'conversation',
  newChat: true,
  placeholder: assistantPanelPtBr.placeholder,
  placement: 'docked',
  retry: true,
  suggestions: true,
  title: 'Assistente',
  typing: false,
}

const noop = () => {}

export const ComposedAssistant = ({
  attach,
  badge,
  description,
  disclaimer,
  end,
  expandToggle,
  expanded,
  greeting,
  history,
  messages,
  newChat,
  onAttach = noop,
  onEnd = noop,
  onExpandedChange = noop,
  onHistory = noop,
  onNewChat = noop,
  onRetry = noop,
  onSend = noop,
  onSuggestion = noop,
  placeholder,
  placement,
  retry,
  suggestions,
  title,
  typing,
}: Readonly<AssistantStoryArgs>) => (
  <AssistantPanel
    badge={badge}
    description={description || undefined}
    disclaimer={disclaimer}
    expanded={expanded}
    greeting={greeting || undefined}
    labels={{
      ...assistantPanelPtBr.labels,
      ...(title ? { title } : undefined),
    }}
    messages={messageSets[messages]}
    onAttach={attach ? onAttach : undefined}
    onEnd={end ? onEnd : undefined}
    onExpandedChange={expandToggle ? onExpandedChange : undefined}
    onHistory={history ? onHistory : undefined}
    onNewChat={newChat ? onNewChat : undefined}
    onRetry={retry ? onRetry : undefined}
    onSend={onSend}
    onSuggestion={onSuggestion}
    placeholder={placeholder}
    placement={placement}
    suggestions={suggestions ? assistantSuggestions : undefined}
    typing={typing}
  />
)
