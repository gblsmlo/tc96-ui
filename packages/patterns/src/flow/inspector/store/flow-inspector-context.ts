import { createContext, useContext } from 'react'
import { defaultFlowInspectorLabels } from '../lib/labels'
import type { FlowInspectorLabels } from '../types'

export const FlowInspectorContext = createContext<
  FlowInspectorLabels | undefined
>(undefined)

export function useFlowInspectorLabels(
  labels?: Partial<FlowInspectorLabels>,
): FlowInspectorLabels {
  const context = useContext(FlowInspectorContext)
  return { ...(context ?? defaultFlowInspectorLabels), ...labels }
}
