import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import type { FlowInspectorLabels } from '../types'

export const defaultFlowInspectorLabels: FlowInspectorLabels = {
  abandonment: 'Drop-off',
  close: 'Close step details',
  completed: 'Completed',
  details: 'Details',
  duration: 'Duration',
  empty: '—',
  entered: 'Entered',
  lastRun: 'Last run',
  logAllSteps: 'All steps',
  logFilter: 'Filter logs',
  logThisStep: 'This step',
  logsEmptyDescription: 'Run the flow to see what each step logs.',
  logsEmptyTitle: 'No logs yet',
  noRunNote: 'No run reached this step.',
  run: 'Run',
  state: 'State',
  statuses: {
    failed: 'Failed',
    idle: 'Idle',
    'not-run': 'Not run',
    running: 'Running',
    skipped: 'Skipped',
    success: 'Success',
  },
  tabs: { build: 'Build', logs: 'Logs', status: propertyLabels.status },
  tabsLabel: 'Step sections',
  testRuns: 'Test runs',
  unconnectedDescription: 'Connect a step to this one.',
  unconnectedTitle: 'Nothing reaches this step.',
}
