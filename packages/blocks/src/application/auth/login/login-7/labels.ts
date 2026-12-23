import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Login7Labels } from './types'

export const defaultLogin7Labels: Login7Labels = {
  ...defaultAuthCommonLabels,
  description: 'Enter your email and password to access your account.',
  footerLinksLabel: 'Footer links',
  forgotPassword: 'Forgot your password?',
  noAccount: 'Do not have an account?',
  providersSeparator: 'or continue with',
  signup: 'Create account',
  submit: 'Sign in',
  title: 'Sign in',
}
