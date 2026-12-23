import type { FlowCanvas } from '@tc96/patterns/flow/canvas/composition/flow-canvas/flow-canvas'
import type { ComponentProps } from 'react'

export type Flow3Status =
  'failed' | 'pending' | 'running' | 'succeeded' | 'waiting-approval'

export interface Flow3Step {
  description?: string
  durationMs?: number
  id: string
  name: string
  owner?: string
  status: Flow3Status
}

export interface Flow3Connection {
  id: string
  source: string
  target: string
}

export interface Flow3Labels {
  approvalDescription: string
  approvalsTitle: string
  approve: string
  approveStep: (name: string) => string
  canvas: string
  /** Texts of the canvas the block has no key for, such as the zoom controls; each one defaults to English. */
  canvasControls?: Omit<
    NonNullable<ComponentProps<typeof FlowCanvas>['labels']>,
    'canvas' | 'statuses' | 'stepName'
  >
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  loading: string
  noApprovals: string
  reject: string
  rejectStep: (name: string) => string
  replay: string
  retry: string
  statuses: Record<Flow3Status, string>
  summary: (completed: number, total: number) => string
  summaryTitle: string
  title: string
}

export interface Flow3Props {
  /** Extra classes merged into the root element. */
  className?: string
  /** Edges between steps, from source to target. */
  connections: Flow3Connection[]
  /** Renders the error surface with a retry action. */
  error?: boolean
  /** Overrides any of the block texts. */
  labels?: Partial<Flow3Labels>
  /** Called with the step id by Aprovar; without it the button is not rendered. */
  onApprove?: (stepId: string) => void
  /** Called with the step id by Recusar; without it the button is not rendered. */
  onReject?: (stepId: string) => void
  /** Called by Reexecutar; without it the button is not rendered. */
  onReplay?: () => void
  /** Called by the retry action of the error surface. */
  onRetry?: () => void
  /** Renders the skeleton; it wins over `error` and an empty `steps`. */
  pending?: boolean
  /** Steps of the run with their status; the block only lays them out and counts them. */
  steps: Flow3Step[]
}
