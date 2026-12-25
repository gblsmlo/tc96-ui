import {
  defaultAuthCommonLabels,
  defaultAuthNewPasswordLabels,
} from '../../shared/labels'
import type { Signup1Labels } from './types'

export const defaultSignup1Labels: Signup1Labels = {
  ...defaultAuthCommonLabels,
  ...defaultAuthNewPasswordLabels,
  description: 'Fill in your details to get started.',
  hasAccount: 'Already have an account?',
  login: 'Sign in',
  name: 'Name',
  privacy: 'Privacy Policy',
  providersSeparator: 'or sign up with email and password',
  submit: 'Create account',
  terms: 'Terms of Use',
  termsAnd: 'and the',
  termsLead: 'By creating an account you agree to the',
  title: 'Create account',
}
