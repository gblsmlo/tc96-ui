import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Login8Labels } from './types'

export const defaultLogin8Labels: Login8Labels = {
  description: 'Enter your email and we will send you a link to sign in.',
  email: defaultAuthCommonLabels.email,
  emailHint: 'Your access link is valid for 15 minutes.',
  errorTitle: defaultAuthCommonLabels.errorTitle,
  providerContinue: defaultAuthCommonLabels.providerContinue,
  providersGroup: defaultAuthCommonLabels.providersGroup,
  providersSeparator: 'or continue with',
  submit: 'Send access link',
  title: 'Sign in to your account',
}
