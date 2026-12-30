import { createContext, useContext } from 'react'
import { usePatternTexts } from '../../../locale/use-pattern-texts'
import { type AssistantLabels, assistantDefaultTexts } from '../core'

export const AssistantLabelsContext = createContext<
  AssistantLabels | undefined
>(undefined)

export function useAssistantLabels(
  labels?: Partial<AssistantLabels>,
): AssistantLabels {
  const texts = usePatternTexts('assistant', assistantDefaultTexts)
  return { ...(useContext(AssistantLabelsContext) ?? texts.labels), ...labels }
}
