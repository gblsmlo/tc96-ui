import type { OnboardingBaseLabels } from './types'

export const defaultOnboardingLabels: OnboardingBaseLabels = {
  back: 'Back',
  errorTitle: 'Could not continue',
  finish: 'Finish',
  next: 'Continue',
  skip: 'Skip',
  start: 'Get started',
  stepOf: (current, total) => `Step ${current} of ${total}`,
  successDescription: 'Your account is set up. You can start using it now.',
  successTitle: 'All set',
}
