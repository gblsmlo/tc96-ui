import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Login6Labels } from './types'

export const defaultLogin6Labels: Login6Labels = {
  ...defaultAuthCommonLabels,
  description: 'Enter your email and password to access your account.',
  forgotPassword: 'Forgot your password?',
  mediaLabel: 'Product overview',
  noAccount: 'Do not have an account?',
  providersSeparator: 'or continue with',
  signup: 'Create account',
  submit: 'Sign in',
  title: 'Sign in',
}
