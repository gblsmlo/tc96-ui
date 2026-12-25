import {
  defaultAuthCommonLabels,
  defaultAuthNewPasswordLabels,
} from '../../shared/labels'
import type { ResetPassword1Labels } from './types'

export const defaultResetPassword1Labels: ResetPassword1Labels = {
  ...defaultAuthNewPasswordLabels,
  backToLogin: 'Back to sign in',
  description: 'Choose a new password for your account.',
  errorTitle: defaultAuthCommonLabels.errorTitle,
  hidePassword: defaultAuthCommonLabels.hidePassword,
  newPassword: 'New password',
  showPassword: defaultAuthCommonLabels.showPassword,
  submit: 'Reset password',
  title: 'Reset password',
}
