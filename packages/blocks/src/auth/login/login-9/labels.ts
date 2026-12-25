import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Login9Labels } from './types'

export const defaultLogin9Labels: Login9Labels = {
  asideLabel: 'Customer testimonial',
  description: 'Enter your email and we will send you a link to sign in.',
  email: defaultAuthCommonLabels.email,
  emailHint: 'Your access link is valid for 15 minutes.',
  errorTitle: defaultAuthCommonLabels.errorTitle,
  providerContinue: defaultAuthCommonLabels.providerContinue,
  providersGroup: defaultAuthCommonLabels.providersGroup,
  providersSeparator: 'or continue with',
  rating: (stars) => `Rating: ${stars} out of 5 stars`,
  submit: 'Send access link',
  title: 'Sign in to your account',
}
