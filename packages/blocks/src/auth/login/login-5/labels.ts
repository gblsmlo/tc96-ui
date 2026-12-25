import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Login5Labels } from './types'

export const defaultLogin5Labels: Login5Labels = {
  backToMethods: 'Other ways to sign in',
  description: 'Choose how you want to access your account.',
  email: defaultAuthCommonLabels.email,
  emailDescription: 'Enter your email and password to access your account.',
  emailMethod: 'Email and password',
  emailTitle: 'Sign in with email',
  errorTitle: defaultAuthCommonLabels.errorTitle,
  forgotPassword: 'Forgot your password?',
  hidePassword: defaultAuthCommonLabels.hidePassword,
  methodsGroup: 'Ways to sign in',
  noAccount: 'Do not have an account?',
  password: defaultAuthCommonLabels.password,
  showPassword: defaultAuthCommonLabels.showPassword,
  signup: 'Create account',
  submit: 'Sign in',
  title: 'Sign in',
}
