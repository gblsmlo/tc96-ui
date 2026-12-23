import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Login1Labels } from './types'

export const defaultLogin1Labels: Login1Labels = {
  ...defaultAuthCommonLabels,
  description: 'Enter your email and password to access your account.',
  forgotPassword: 'Forgot your password?',
  noAccount: 'Do not have an account?',
  remember: 'Remember me',
  signup: 'Create account',
  submit: 'Sign in',
  title: 'Sign in',
}
