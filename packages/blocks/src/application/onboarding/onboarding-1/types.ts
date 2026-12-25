import type { ReactNode } from 'react'

/** One step of the onboarding: its heading and the body the consumer renders. */
export interface OnboardingStep {
  /** The step body, usually a form the consumer owns. */
  content: ReactNode
  /** Optional line under the step title. */
  description?: string
  /** Identifies the step and is passed to the callbacks. */
  id: string
  /** The step heading. */
  title: string
}

/** The texts of `Onboarding1`. */
export interface Onboarding1Labels {
  /** Text of the back action. */
  back: string
  /** Title of the error alert. */
  errorTitle: string
  /** Text of the forward action on the last step, in place of `next`. */
  finish: string
  /** Text of the forward action. */
  next: string
  /** Text of the skip action. */
  skip: string
  /** Text of the action on the success state. */
  start: string
  /** Builds the progress text from the current position and the total. */
  stepOf: (current: number, total: number) => string
  /** Description of the success state. */
  successDescription: string
  /** Title of the success state. */
  successTitle: string
  /** Accessible name of the section. */
  label: string
  /** Accessible name of the stepper. */
  steps: string
}

/** Props of `Onboarding1`. The block keeps no state: the consumer controls the step. */
export interface Onboarding1Props {
  /** Merged into the root classes. */
  className?: string
  /** Shows the success state in place of the steps. */
  completed?: boolean
  /** Message shown in an `Alert` above the actions. */
  error?: string
  /** Called by the action of the last step, after `onContinue`; the consumer submits and then sets `completed`. */
  onComplete?: () => void
  /** Called before Continue moves or completes; returning `false` keeps the step, which is where a step validates. */
  onContinue?: (stepId: string) => boolean | undefined
  /** Called by the start action of the success state. */
  onFinish: () => void
  /** Called by Skip with the current step id; without it the skip action is not rendered. */
  onSkip?: (stepId: string) => void
  /** Called with the id of the step to show when Back or Continue moves. */
  onStepChange: (id: string) => void
  /** Disables Back and Skip and puts Continue in its loading state. */
  pending?: boolean
  /** The `id` of the current step; an unknown `id` renders no step and disables the moves. */
  step: string
  /** The steps, in order. */
  steps: OnboardingStep[]
  /** Overrides the texts of the block. */
  labels?: Partial<Onboarding1Labels>
}
