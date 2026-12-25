import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Login2Labels } from './types'

export const defaultLogin2Labels: Login2Labels = {
  description: 'Enter your email and password to access your account.',
  email: defaultAuthCommonLabels.email,
  errorTitle: defaultAuthCommonLabels.errorTitle,
  hidePassword: defaultAuthCommonLabels.hidePassword,
  password: defaultAuthCommonLabels.password,
  showPassword: defaultAuthCommonLabels.showPassword,
  submit: 'Sign in',
  title: 'Sign in',
}
