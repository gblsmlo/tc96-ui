import type { FlowRunStatus } from '../../canvas/core'
import type { FlowInspectorTab } from '../core'

/** Texts of the inspector parts, by default in the language of the `LocaleProvider`, or in English. */
export interface FlowInspectorLabels {
  close: string
  tabsLabel: string
  tabs: Record<FlowInspectorTab, string>
  details: string
  lastRun: string
  state: string
  duration: string
  run: string
  testRuns: string
  entered: string
  completed: string
  abandonment: string
  noRunNote: string
  statuses: Record<FlowRunStatus, string>
  logFilter: string
  logThisStep: string
  logAllSteps: string
  logsEmptyTitle: string
  logsEmptyDescription: string
  unconnectedTitle: string
  unconnectedDescription: string
  empty: string
}
