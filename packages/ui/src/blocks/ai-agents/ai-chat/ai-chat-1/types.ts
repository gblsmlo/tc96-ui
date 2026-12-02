import type { ReactNode } from 'react'

export type AiChat1ChipKind = 'file' | 'link' | 'page'

export interface AiChat1Chip {
  id: string
  kind?: AiChat1ChipKind
  label: string
}

export interface AiChat1Thread {
  id: string
  pinned?: boolean
  title: string
}

export interface AiChat1Model {
  description?: string
  id: string
  label: string
}

export interface AiChat1Starter {
  icon?: ReactNode
  id: string
  label: string
  prompts: readonly string[]
}

export interface AiChat1AttachAction {
  icon?: ReactNode
  id: string
  label: string
}

export interface AiChat1Source {
  href: string
  id: string
  title: string
}

export interface AiChat1Code {
  code: string
  language: string
}

export interface AiChat1Reasoning {
  seconds: number
  text: string
}

export type AiChat1Feedback = 'up' | 'down'

export interface AiChat1UserMessage {
  chips?: readonly AiChat1Chip[]
  id: string
  role: 'user'
  text: string
}

export interface AiChat1AssistantMessage {
  code?: AiChat1Code
  feedback?: AiChat1Feedback
  id: string
  model?: string
  reasoning?: AiChat1Reasoning
  role: 'assistant'
  sources?: readonly AiChat1Source[]
  text: string
}

export type AiChat1Message = AiChat1UserMessage | AiChat1AssistantMessage

export interface AiChat1Usage {
  limit: number
  used: number
}

export interface AiChat1Labels {
  assistant: string
  attach: string
  chips: string
  code: (language: string) => string
  contextWindow: string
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
  newThread: string
  pinned: string
  prompt: string
  promptPlaceholder: string
  reasoning: (seconds: number) => string
  recent: string
  regenerate: string
  removeChip: (label: string) => string
  retry: string
  send: string
  sources: string
  starterCategories: string
  starterDescription: string
  starterTitle: string
  stop: string
  thinking: string
  threadSwitcher: string
  title: string
  transcript: string
  usage: (used: string, limit: string) => string
  webSearch: string
}

export interface AiChat1Props {
  /** Entries of the attach menu, grouped by kind. */
  attachActions?: readonly AiChat1AttachAction[]
  /** Context items attached to the draft, shown as removable chips. */
  chips?: readonly AiChat1Chip[]
  /** Extra classes merged into the root element. */
  className?: string
  /** Shows the error state in place of the data. */
  error?: boolean
  /** Whether extended thinking is on. */
  extendedThinking?: boolean
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels?: Partial<AiChat1Labels>
  /** Whether voice input is listening. */
  listening?: boolean
  /** BCP 47 locale used to format dates and numbers. */
  locale?: string
  /** The turns of the thread in order; the last answer may be growing while it streams. */
  messages: readonly AiChat1Message[]
  /** Id of the selected model. */
  model?: string
  /** Models the model menu offers. */
  models?: readonly AiChat1Model[]
  /** Called with the id of the attach action the user picked. */
  onAttach?: (actionId: string) => void
  /** Called with the id of the context chip the user removes. */
  onChipRemove?: (chipId: string) => void
  /** Called with the id of the answer the user copies. */
  onCopy?: (text: string, messageId: string) => void
  /** Called with the new extended thinking state when the user toggles it. */
  onExtendedThinkingChange?: (enabled: boolean) => void
  /** Called when the user exports; the action shows only when set. */
  onExport?: () => void
  /** Called with the id of the answer and the rating when the user rates it. */
  onFeedback?: (messageId: string, feedback: AiChat1Feedback | null) => void
  /** Called with the new listening state when the user toggles voice input. */
  onListeningChange?: (listening: boolean) => void
  /** Called with the id of the model the user picks. */
  onModelChange?: (modelId: string) => void
  /** Called when the user starts a new thread. */
  onNewThread?: () => void
  /** Called with the id of the answer the user regenerates. */
  onRegenerate?: (messageId: string) => void
  /** Called when the user retries after an error. */
  onRetry?: () => void
  /** Called with the draft text and its context when the user sends. */
  onSend: (text: string) => void
  /** Called when the user stops the answer. */
  onStop?: () => void
  /** Called with the id of the thread the user switches to. */
  onThreadChange?: (threadId: string) => void
  /** Called with the new web search state when the user toggles it. */
  onWebSearchChange?: (enabled: boolean) => void
  /** Shows the loading state in place of the data. */
  pending?: boolean
  /** The assistant is answering; the composer shows stop instead of send. */
  responding?: boolean
  /** Prompt shortcuts of the starter view, grouped by category. */
  starters?: readonly AiChat1Starter[]
  /** Id of the open thread. */
  threadId?: string
  /** Threads the thread switcher lists. */
  threads?: readonly AiChat1Thread[]
  /** Tokens used of the context window. */
  usage?: AiChat1Usage
  /** Whether web search is on. */
  webSearch?: boolean
}
