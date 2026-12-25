import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Login4Labels } from './types'

export const defaultLogin4Labels: Login4Labels = {
  description: 'Enter your email and we will send you a link to sign in.',
  didNotReceive: 'Did not get the email?',
  email: defaultAuthCommonLabels.email,
  errorTitle: defaultAuthCommonLabels.errorTitle,
  passwordLogin: 'Sign in with password',
  providerContinue: defaultAuthCommonLabels.providerContinue,
  providersGroup: defaultAuthCommonLabels.providersGroup,
  providersSeparator: defaultAuthCommonLabels.providersSeparator,
  resend: 'Resend link',
  resendIn: (seconds) => `Resend in ${seconds}s`,
  sentDescription: (destination) =>
    destination
      ? `We sent a sign-in link to ${destination}.`
      : 'We sent a sign-in link to your email.',
  sentTitle: 'Check your email',
  submit: 'Send link',
  title: 'Sign in with a link',
}
