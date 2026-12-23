import { defaultAuthCommonLabels } from '../../shared/labels'
import type { MagicLink6Labels } from './types'

export const defaultMagicLink6Labels: MagicLink6Labels = {
  description: 'Enter your email and we will send you an access link.',
  didNotReceive: 'Did not get the email?',
  email: defaultAuthCommonLabels.email,
  errorTitle: defaultAuthCommonLabels.errorTitle,
  mediaLabel: 'Product overview',
  noAccount: 'Do not have an account?',
  providerContinue: defaultAuthCommonLabels.providerContinue,
  providersGroup: defaultAuthCommonLabels.providersGroup,
  providersSeparator: 'or continue with',
  resend: 'Resend link',
  resendIn: (seconds) => `Resend in ${seconds}s`,
  sentDescription: (destination) =>
    destination
      ? `We sent an access link to ${destination}.`
      : 'We sent an access link to your email.',
  sentTitle: 'Check your email',
  signup: 'Create account',
  submit: 'Send access link',
  title: 'Sign in with a link',
  useAnotherEmail: 'Use another email',
}
