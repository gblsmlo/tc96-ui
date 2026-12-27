import type { ReactNode } from 'react'
import type {
  ChatAttachAction,
  ChatChip,
  ChatModel,
} from '../../shared/chat-composer/types'

export interface ChatThreadStarter {
  icon?: ReactNode | undefined
  id: string
  label: string
  prompts: readonly string[]
}

export interface ChatThreadSource {
  href: string
  id: string
  title: string
}

export interface ChatThreadCode {
  code: string
  language: string
}

export type ChatThreadStepKind =
  'command' | 'file' | 'search' | 'thought' | 'tool'

/** One thing an agent did before it answered. */
export interface ChatThreadStep {
  /** The command or the tool call as it ran, shown in monospace. */
  call?: string | undefined
  id: string
  kind: ChatThreadStepKind
  /** What came back, such as a count or a value. */
  result?: string | undefined
  title: string
}

/** What an agent did to reach an answer: the steps in order and the time they took. */
export interface ChatThreadRun {
  seconds: number
  steps: readonly ChatThreadStep[]
}

export type ChatThreadFeedback = 'up' | 'down'

export interface ChatThreadUserMessage {
  chips?: readonly ChatChip[] | undefined
  id: string
  role: 'user'
  text: string
}

/** One of the agents that answer in the thread. */
export interface ChatThreadAgent {
  /** URL of the picture; without it the initials of the name show. */
  avatar?: string | undefined
  id: string
  name: string
}

export interface ChatThreadAssistantMessage {
  /** Id of the agent that wrote the answer; without it the name is the one of the model. */
  agentId?: string | undefined
  code?: ChatThreadCode | undefined
  feedback?: ChatThreadFeedback | undefined
  id: string
  model?: string | undefined
  role: 'assistant'
  /** The steps behind the answer, folded under one line. */
  run?: ChatThreadRun | undefined
  sources?: readonly ChatThreadSource[] | undefined
  text: string
}

export type ChatThreadMessage =
  ChatThreadUserMessage | ChatThreadAssistantMessage

export interface ChatThreadLabels {
  assistant: string
  attach: string
  chips: string
  code: (language: string) => string
  conversation: string
  copy: string
  copyCode: string
  disclaimer: string
  dislike: string
  errorDescription: string
  errorTitle: string
  extendedThinking: string
  jump: string
  like: string
  listening: string
  loading: string
  messageActions: (author: string) => string
  microphone: string
  model: string
  prompt: string
  promptPlaceholder: string
  regenerate: string
  removeChip: (label: string) => string
  retry: string
  run: (steps: number, seconds: number) => string
  send: string
  sources: string
  starterCategories: string
  starterDescription: string
  starterTitle: string
  stop: string
  thinking: string
  title: string
  webSearch: string
}

/** Props of the conversation blocks that reach the thread unchanged. */
export interface ChatThreadOptions {
  /** The agents that answer in the thread, each with a name and a picture. */
  agents?: readonly ChatThreadAgent[] | undefined
  /** Entries of the attach menu, grouped by kind. */
  attachActions?: readonly ChatAttachAction[] | undefined
  /** Context items attached to the draft, shown as removable chips. */
  chips?: readonly ChatChip[] | undefined
  /** Shows the error state in place of the data. */
  error?: boolean | undefined
  /** Whether extended thinking is on. */
  extendedThinking?: boolean | undefined
  /** Whether voice input is listening. */
  listening?: boolean | undefined
  /** The turns of the thread in order; the last answer may be growing while it streams. */
  messages: readonly ChatThreadMessage[]
  /** Id of the selected model. */
  model?: string | undefined
  /** Models the model menu offers. */
  models?: readonly ChatModel[] | undefined
  /** Called with the id of the attach action the user picked. */
  onAttach?: ((actionId: string) => void) | undefined
  /** Called with the id of the context chip the user removes. */
  onChipRemove?: ((chipId: string) => void) | undefined
  /** Called with the id of the answer the user copies. */
  onCopy?: ((text: string, messageId: string) => void) | undefined
  /** Called with the new extended thinking state when the user toggles it. */
  onExtendedThinkingChange?: ((enabled: boolean) => void) | undefined
  /** Called with the id of the answer and the rating when the user rates it. */
  onFeedback?:
    | ((messageId: string, feedback: ChatThreadFeedback | null) => void)
    | undefined
  /** Called with the new listening state when the user toggles voice input. */
  onListeningChange?: ((listening: boolean) => void) | undefined
  /** Called with the id of the model the user picks. */
  onModelChange?: ((modelId: string) => void) | undefined
  /** Called with the id of the answer the user regenerates. */
  onRegenerate?: ((messageId: string) => void) | undefined
  /** Called when the user retries after an error. */
  onRetry?: (() => void) | undefined
  /** Called with the draft text and its context when the user sends. */
  onSend: (text: string) => void
  /** Called when the user stops the answer. */
  onStop?: (() => void) | undefined
  /** Called with the new web search state when the user toggles it. */
  onWebSearchChange?: ((enabled: boolean) => void) | undefined
  /** Shows the loading state in place of the data. */
  pending?: boolean | undefined
  /** The assistant is answering; the composer shows stop instead of send. */
  responding?: boolean | undefined
  /** Prompt shortcuts of the starter view, grouped by category. */
  starters?: readonly ChatThreadStarter[] | undefined
  /** Whether web search is on. */
  webSearch?: boolean | undefined
}
