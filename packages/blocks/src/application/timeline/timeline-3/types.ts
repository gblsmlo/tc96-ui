/** Decision state of an approval step. */
export type Timeline3Status = 'approved' | 'pending' | 'rejected'

/** The person responsible for a step. */
export interface Timeline3Owner {
  /** Photo; without it the initials show. */
  image?: string
  /** Name of the owner. */
  name: string
}

/** One step of the approval flow. */
export interface Timeline3Step {
  /** Date of the step, already formatted by the app. */
  date: string
  /** Identifies the step. */
  id: string
  /** Name of the step. */
  name: string
  /** Who owns the step. */
  owner: Timeline3Owner
  /** Decision state; picks the badge. */
  status: Timeline3Status
}

/** The texts of `Timeline3`, with English defaults. */
export interface Timeline3Labels {
  /** Text of the approve button. */
  approve: string
  /** Marker shown on the current step. */
  currentStep: string
  /** Description of the empty state. */
  emptyDescription: string
  /** Title of the empty state. */
  emptyTitle: string
  /** Description of the error surface. */
  errorDescription: string
  /** Title of the error surface. */
  errorTitle: string
  /** Accessible name of the skeleton. */
  loading: string
  /** Text of the reject button. */
  reject: string
  /** Text of the retry button. */
  retry: string
  /** Badge text of each status. */
  statuses: Record<Timeline3Status, string>
  /** Accessible name of the step list. */
  title: string
}

/** Props of `Timeline3`. */
export interface Timeline3Props {
  /** Merged into the root classes. */
  className?: string
  /**
   * Id of the step waiting for a decision; only that step shows the approve and reject buttons.
   */
  currentStepId?: string
  /** Renders the error surface; wins over the empty state. */
  error?: boolean
  /** Overrides the texts of the block. */
  labels?: Partial<Timeline3Labels>
  /** Called with the step id when approve is pressed. */
  onApprove?: (stepId: string) => void
  /** Called with the step id when reject is pressed. */
  onReject?: (stepId: string) => void
  /** Called by the retry button; without it the button is not rendered. */
  onRetry?: () => void
  /**
   * Renders the skeleton in place of the steps; wins over `error` and the empty state.
   */
  pending?: boolean
  /** The steps in order; an empty array renders the empty state. */
  steps: Timeline3Step[]
}
