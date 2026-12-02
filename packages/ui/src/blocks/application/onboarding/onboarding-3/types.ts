import type { OnboardingBaseLabels, OnboardingBaseProps } from '../shared/types'

export type { OnboardingStep } from '../shared/types'

/** The texts of `Onboarding3`. */
export interface Onboarding3Labels extends OnboardingBaseLabels {
  /** Accessible name of the dialog close button. */
  close: string
  /** Accessible name of the steps. */
  steps: string
}

/** Props of `Onboarding3`. */
export interface Onboarding3Props extends OnboardingBaseProps {
  /** Overrides the texts of the block. */
  labels?: Partial<Onboarding3Labels>
  /** Called when the dialog asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Whether the dialog is open. */
  open: boolean
}
