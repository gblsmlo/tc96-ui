import {
  defaultAuthCommonLabels,
  defaultAuthNewPasswordLabels,
} from '../../shared/labels'
import type { ResetPassword2Labels } from './types'

export const defaultResetPassword2Labels: ResetPassword2Labels = {
  ...defaultAuthNewPasswordLabels,
  backToLogin: 'Back to sign in',
  description: 'Choose a new password for your account.',
  errorTitle: defaultAuthCommonLabels.errorTitle,
  expiredDescription:
    'This reset link has expired. Request a new one to continue.',
  expiredTitle: 'Link expired',
  expiringSoon: 'This link expires in less than a minute.',
  hidePassword: defaultAuthCommonLabels.hidePassword,
  linkExpiresIn: (time) => `This link expires in ${time}`,
  newPassword: 'New password',
  requestNewLink: 'Request new link',
  requestNewLinkIn: (time) => `Request again in ${time}`,
  showPassword: defaultAuthCommonLabels.showPassword,
  submit: 'Reset password',
  title: 'Reset password',
}
