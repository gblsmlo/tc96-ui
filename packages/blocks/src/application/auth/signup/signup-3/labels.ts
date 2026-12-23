import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Signup3Labels } from './types'

export const defaultSignup3Labels: Signup3Labels = {
  ...defaultAuthCommonLabels,
  brandsGroup: 'Companies that use the product',
  description: 'No credit card. Cancel anytime.',
  email: 'Work email',
  hasAccount: 'Already have an account?',
  heading: 'Everything your team needs to sell more',
  login: 'Sign in',
  passwordPlaceholder: 'At least 8 characters',
  pitch:
    'Bring clients, deals and conversations together and follow every stage of the funnel.',
  privacy: 'Privacy Policy',
  providersGroup: 'Create account with another service',
  providersSeparator: 'OR',
  submit: 'Start free trial',
  terms: 'Terms of Use',
  termsAnd: 'and the',
  termsLead: 'By creating an account you agree to the',
  title: 'Start your 14-day trial',
}
