import { createContext, useContext } from 'react'
import { defaultFlowInspectorLabels } from '../lib/labels'
import type { FlowInspectorLabels } from '../types'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

export const FlowInspectorContext = createContext<
  FlowInspectorLabels | undefined
>(undefined)

export function useFlowInspectorLabels(
  labels?: Partial<FlowInspectorLabels>,
): FlowInspectorLabels {
  const texts = usePatternTexts('flowInspector', defaultFlowInspectorLabels)
  const context = useContext(FlowInspectorContext)
  return { ...(context ?? texts), ...labels }
}
