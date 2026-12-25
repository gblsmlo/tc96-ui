import type { AuthCommonLabels, AuthNewPasswordLabels } from './types'

export const defaultAuthCommonLabels: AuthCommonLabels = {
  email: 'Email',
  errorTitle: 'Could not continue',
  hidePassword: 'Hide password',
  password: 'Password',
  providerContinue: (label) => `Continue with ${label}`,
  providersGroup: 'Sign in with another service',
  providersSeparator: 'or continue with email',
  showPassword: 'Show password',
}

export const defaultAuthNewPasswordLabels: AuthNewPasswordLabels = {
  confirmPassword: 'Confirm password',
  passwordMismatch: 'The passwords do not match.',
  suggestionLowercase: 'lowercase letter',
  suggestionMet: 'met',
  suggestionMissing: 'missing',
  suggestionNumber: 'number',
  suggestionSymbol: 'symbol',
  suggestionUppercase: 'uppercase letter',
}

export function resolveAuthLabels<TLabels>(
  defaults: TLabels,
  labels?: Partial<TLabels>,
): TLabels {
  return { ...defaults, ...labels }
}
