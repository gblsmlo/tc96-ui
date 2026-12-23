import {
  defaultAuthCommonLabels,
  defaultAuthNewPasswordLabels,
} from '../../shared/labels'
import type { Signup2Labels } from './types'

export const defaultSignup2Labels: Signup2Labels = {
  ...defaultAuthNewPasswordLabels,
  description: 'Fill in your details to get started.',
  email: defaultAuthCommonLabels.email,
  errorTitle: defaultAuthCommonLabels.errorTitle,
  hidePassword: defaultAuthCommonLabels.hidePassword,
  name: 'Name',
  password: defaultAuthCommonLabels.password,
  showPassword: defaultAuthCommonLabels.showPassword,
  submit: 'Create account',
  title: 'Create account',
}
