import {
  defaultAuthCommonLabels,
  defaultAuthNewPasswordLabels,
} from '../../shared/labels'
import type { Signup6Labels } from './types'

export const defaultSignup6Labels: Signup6Labels = {
  ...defaultAuthCommonLabels,
  ...defaultAuthNewPasswordLabels,
  description: 'Fill in your details to create your account.',
  hasAccount: 'Already have an account?',
  login: 'Sign in',
  mediaLabel: 'Product overview',
  name: 'Name',
  privacy: 'Privacy Policy',
  providersSeparator: 'or continue with',
  submit: 'Create account',
  terms: 'Terms of Use',
  termsAnd: 'and the',
  termsLead: 'By creating an account you agree to the',
  title: 'Create account',
}
