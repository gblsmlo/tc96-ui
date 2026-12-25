import type { Onboarding1Labels } from './types'

export const defaultOnboarding1Labels: Onboarding1Labels = {
  back: 'Back',
  errorTitle: 'Could not continue',
  finish: 'Finish',
  next: 'Continue',
  skip: 'Skip',
  start: 'Get started',
  stepOf: (current, total) => `Step ${current} of ${total}`,
  successDescription: 'Your account is set up. You can start using it now.',
  successTitle: 'All set',
  label: 'Initial setup',
  steps: 'Setup steps',
}
