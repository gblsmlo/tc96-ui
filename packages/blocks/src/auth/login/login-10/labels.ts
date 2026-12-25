import { defaultAuthCommonLabels } from '../../shared/labels'
import type { Login10Labels } from './types'

export const defaultLogin10Labels: Login10Labels = {
  ...defaultAuthCommonLabels,
  asideDescription:
    "Organize your team's clients, tasks and conversations in one place.",
  asideHeading: 'All your work, in one place',
  asideLabel: 'About the product',
  description: 'Enter your email and password to access your account.',
  footerLinks: 'Footer links',
  forgotPassword: 'Forgot your password?',
  noAccount: 'Do not have an account?',
  providersSeparator: 'or continue with',
  showTestimonial: (name) => `Show testimonial from ${name}`,
  signup: 'Create account',
  submit: 'Sign in',
  testimonials: 'Customer testimonials',
  title: 'Welcome back',
}
