import { assistant as assistantDefaultTexts } from '@tc96/locales/en/patterns/assistant'
export { assistantDefaultTexts }
export type AssistantPlacement = 'floating' | 'docked'

export type AssistantMessageRole = 'user' | 'assistant'

export interface AssistantMessage {
  at?: string
  error?: boolean
  id: string
  role: AssistantMessageRole
  text: string
  time?: string
}

export interface AssistantSuggestion {
  id: string
  label: string
}

export interface AssistantLabels {
  attach: string
  beta: string
  composer: string
  conversation: string
  end: string
  expand: string
  history: string
  jump: string
  minimize: string
  newChat: string
  retry: string
  send: string
  suggestions: string
  title: string
  typing: string
}

export const assistantDefaultLabels = assistantDefaultTexts.labels

/** Texts of `AssistantPanel` and its parts. */
export interface AssistantTexts {
  disclaimer: string
  labels: AssistantLabels
  placeholder: string
}

export const assistantDefaultDisclaimer = assistantDefaultTexts.disclaimer

export const assistantDefaultPlaceholder = assistantDefaultTexts.placeholder

export function mergeAssistantLabels(
  labels?: Partial<AssistantLabels>,
): AssistantLabels {
  return { ...assistantDefaultLabels, ...labels }
}

export function assistantDraftText(text: string): string | null {
  const trimmed = text.trim()
  return trimmed === '' ? null : trimmed
}

export function assistantItemCount(
  messages: readonly AssistantMessage[],
  typing: boolean,
): number {
  return messages.length + (typing ? 1 : 0)
}
