import { createContext, useContext } from 'react'
import { type AssistantLabels, assistantDefaultLabels } from '../core'

export const AssistantLabelsContext = createContext<AssistantLabels>(
  assistantDefaultLabels,
)

export function useAssistantLabels(
  labels?: Partial<AssistantLabels>,
): AssistantLabels {
  return { ...useContext(AssistantLabelsContext), ...labels }
}
