import { defaultAuthCommonLabels } from '../../shared/labels'
import type { ForgotPassword2Labels } from './types'

export const defaultForgotPassword2Labels: ForgotPassword2Labels = {
  description:
    'Enter your email and we will send you a link to reset your password.',
  email: defaultAuthCommonLabels.email,
  errorTitle: defaultAuthCommonLabels.errorTitle,
  sentDescription: (destination) =>
    destination
      ? `We sent a link to reset your password to ${destination}.`
      : 'We sent a link to reset your password to your email.',
  sentTitle: 'Check your email',
  submit: 'Send link',
  title: 'Forgot your password?',
}
