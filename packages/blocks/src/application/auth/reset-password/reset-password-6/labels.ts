import {
  defaultAuthCommonLabels,
  defaultAuthNewPasswordLabels,
} from '../../shared/labels'
import type { ResetPassword6Labels } from './types'

export const defaultResetPassword6Labels: ResetPassword6Labels = {
  ...defaultAuthNewPasswordLabels,
  backToLogin: 'Back to sign in',
  description: 'Choose a new password for your account.',
  errorTitle: defaultAuthCommonLabels.errorTitle,
  hidePassword: defaultAuthCommonLabels.hidePassword,
  mediaLabel: 'Product overview',
  newPassword: 'New password',
  showPassword: defaultAuthCommonLabels.showPassword,
  submit: 'Reset password',
  title: 'Reset password',
}
