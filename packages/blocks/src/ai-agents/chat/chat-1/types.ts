import type { ReactNode } from 'react'

export type Chat1ChipKind = 'file' | 'link' | 'page'

export interface Chat1Chip {
  id: string
  kind?: Chat1ChipKind
  label: string
}

export interface Chat1Model {
  description?: string
  id: string
  label: string
}

export interface Chat1Starter {
  icon?: ReactNode
  id: string
  label: string
  prompts: readonly string[]
}

export interface Chat1AttachAction {
  icon?: ReactNode
  id: string
  label: string
}

export interface Chat1Source {
  href: string
  id: string
  title: string
}

export interface Chat1Code {
  code: string
  language: string
}

export interface Chat1Reasoning {
  seconds: number
  text: string
}

export type Chat1Feedback = 'up' | 'down'

export interface Chat1UserMessage {
  chips?: readonly Chat1Chip[]
  id: string
  role: 'user'
  text: string
}

export interface Chat1AssistantMessage {
  code?: Chat1Code
  feedback?: Chat1Feedback
  id: string
  model?: string
  reasoning?: Chat1Reasoning
  role: 'assistant'
  sources?: readonly Chat1Source[]
  text: string
}

export type Chat1Message = Chat1UserMessage | Chat1AssistantMessage

export interface Chat1Labels {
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
  reasoning: (seconds: number) => string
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
  title: string
  webSearch: string
}

export interface Chat1Props {
  /** Entries of the attach menu, grouped by kind. */
  attachActions?: readonly Chat1AttachAction[]
  /** Context items attached to the draft, shown as removable chips. */
  chips?: readonly Chat1Chip[]
  /** Extra classes merged into the root element. */
  className?: string
  /** Shows the error state in place of the data. */
  error?: boolean
  /** Whether extended thinking is on. */
  extendedThinking?: boolean
  /** Texts the component shows; any key left out keeps its English default. */
  labels?: Partial<Chat1Labels>
  /** Whether voice input is listening. */
  listening?: boolean
  /** The turns of the thread in order; the last answer may be growing while it streams. */
  messages: readonly Chat1Message[]
  /** Id of the selected model. */
  model?: string
  /** Models the model menu offers. */
  models?: readonly Chat1Model[]
  /** Called with the id of the attach action the user picked. */
  onAttach?: (actionId: string) => void
  /** Called with the id of the context chip the user removes. */
  onChipRemove?: (chipId: string) => void
  /** Called with the id of the answer the user copies. */
  onCopy?: (text: string, messageId: string) => void
  /** Called with the new extended thinking state when the user toggles it. */
  onExtendedThinkingChange?: (enabled: boolean) => void
  /** Called with the id of the answer and the rating when the user rates it. */
  onFeedback?: (messageId: string, feedback: Chat1Feedback | null) => void
  /** Called with the new listening state when the user toggles voice input. */
  onListeningChange?: (listening: boolean) => void
  /** Called with the id of the model the user picks. */
  onModelChange?: (modelId: string) => void
  /** Called with the id of the answer the user regenerates. */
  onRegenerate?: (messageId: string) => void
  /** Called when the user retries after an error. */
  onRetry?: () => void
  /** Called with the draft text and its context when the user sends. */
  onSend: (text: string) => void
  /** Called when the user stops the answer. */
  onStop?: () => void
  /** Called with the new web search state when the user toggles it. */
  onWebSearchChange?: (enabled: boolean) => void
  /** Shows the loading state in place of the data. */
  pending?: boolean
  /** The assistant is answering; the composer shows stop instead of send. */
  responding?: boolean
  /** Prompt shortcuts of the starter view, grouped by category. */
  starters?: readonly Chat1Starter[]
  /** Whether web search is on. */
  webSearch?: boolean
}
