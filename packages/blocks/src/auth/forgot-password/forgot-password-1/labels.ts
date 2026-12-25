import { defaultAuthCommonLabels } from '../../shared/labels'
import type { ForgotPassword1Labels } from './types'

export const defaultForgotPassword1Labels: ForgotPassword1Labels = {
  backToLogin: 'Back to sign in',
  description:
    'Enter your email and we will send you a link to reset your password.',
  didNotReceive: 'Did not get the email?',
  email: defaultAuthCommonLabels.email,
  errorTitle: defaultAuthCommonLabels.errorTitle,
  resend: 'Resend email',
  resendIn: (seconds) => `Resend in ${seconds}s`,
  sentDescription: (destination) =>
    destination
      ? `We sent a link to reset your password to ${destination}.`
      : 'We sent a link to reset your password to your email.',
  sentTitle: 'Check your email',
  submit: 'Send link',
  title: 'Forgot your password?',
}
