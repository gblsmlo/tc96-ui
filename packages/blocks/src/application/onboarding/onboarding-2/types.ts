import type { OnboardingBaseLabels, OnboardingBaseProps } from '../shared/types'

export type { OnboardingStep } from '../shared/types'

/** The texts of `Onboarding2`. */
export interface Onboarding2Labels extends OnboardingBaseLabels {
  /** Accessible name of the section. */
  label: string
}

/** Props of `Onboarding2`. */
export interface Onboarding2Props extends OnboardingBaseProps {
  /** Overrides the texts of the block. */
  labels?: Partial<Onboarding2Labels>
}
