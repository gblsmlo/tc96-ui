import type { OnboardingBaseLabels, OnboardingBaseProps } from '../shared/types'

export type { OnboardingStep } from '../shared/types'

/** The texts of `Onboarding1`. */
export interface Onboarding1Labels extends OnboardingBaseLabels {
  /** Accessible name of the section. */
  label: string
  /** Accessible name of the stepper. */
  steps: string
}

/** Props of `Onboarding1`. */
export interface Onboarding1Props extends OnboardingBaseProps {
  /** Overrides the texts of the block. */
  labels?: Partial<Onboarding1Labels>
}
