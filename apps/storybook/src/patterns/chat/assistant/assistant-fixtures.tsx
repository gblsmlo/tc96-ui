import type { Decorator } from '@storybook/react-vite'
import {
  type AssistantMessage,
  AssistantPanel,
  type AssistantPlacement,
  type AssistantSuggestion,
} from '@tc96/patterns'
import { assistantPanelPtBr } from '../../../vocabulary/pt-br/patterns/assistant.ts'

export const assistantSuggestions: AssistantSuggestion[] = [
  { id: 'why-failed', label: 'Por que o passo Enriquecer empresa falhou?' },
  { id: 'skipped', label: 'Quais passos foram pulados?' },
  { id: 'summary', label: 'Rascunhe um resumo da execução' },
]

const messages: AssistantMessage[] = [
  {
    at: '2026-10-23T14:02:00',
    id: 'm1',
    role: 'user',
    text: 'Por que o passo Enriquecer empresa falhou?',
    time: '14:02',
  },
  {
    at: '2026-10-23T14:02:08',
    id: 'm2',
    role: 'assistant',
    text: 'A chamada ao provedor de dados excedeu o tempo limite de 30 s. O passo tentou duas vezes e foi marcado como falho; os passos seguintes foram pulados.',
    time: '14:02',
  },
  {
    at: '2026-10-23T14:03:00',
    id: 'm3',
    role: 'user',
    text: 'Dá para aumentar o limite?',
    time: '14:03',
  },
  {
    at: '2026-10-23T14:03:10',
    id: 'm4',
    role: 'assistant',
    text: 'Sim. Abra o passo, vá em Build e aumente o tempo limite. Considere também ligar a nova tentativa com espera entre as chamadas.',
    time: '14:03',
  },
]

const failedMessages: AssistantMessage[] = [
  messages[0] as AssistantMessage,
  {
    error: true,
    id: 'm-error',
    role: 'assistant',
    text: 'Não consegui responder agora.',
  },
]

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

export const assistantArgTypes = {
  messages: { control: 'inline-radio', options: Object.keys(messageSets) },
  placement: { control: 'inline-radio', options: ['docked', 'floating'] },
} as const

export const AssistantCanvas: Decorator = (Story) => (
  <div className="relative h-176 w-[56rem] max-w-full">
    <Story />
  </div>
)

export const ComposerCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)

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
