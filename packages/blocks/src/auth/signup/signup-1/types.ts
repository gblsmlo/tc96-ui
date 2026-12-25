import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
  AuthNewPasswordLabels,
  AuthPasswordSuggestion,
  AuthProvider,
} from '../../shared/types'

export interface Signup1Values {
  name: string
  email: string
  password: string
}

export interface Signup1Labels extends AuthCommonLabels, AuthNewPasswordLabels {
  description: string
  hasAccount: string
  login: string
  name: string
  privacy: string
  submit: string
  terms: string
  termsAnd: string
  termsLead: string
  title: string
}

export interface Signup1Props extends AuthBaseProps<Signup1Labels> {
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Signup1Values>
  /** Where the link to sign in goes; without it the link is not rendered. */
  loginHref?: string
  /** Called with the `id` of the provider button the user chose. */
  onProviderSelect?: (id: string) => void
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: Signup1Values) => void
  /** Minimum length the new password must have. */
  passwordMinLength?: number
  /**
   * Character types listed as live feedback under the new password; empty hides
   * the list.
   */
  passwordSuggestions?: AuthPasswordSuggestion[]
  /** Where the privacy link goes; without it the privacy link is not rendered. */
  privacyHref?: string
  /**
   * Providers offered as buttons above the form; none renders no buttons and no
   * separator.
   */
  providers?: AuthProvider[]
  /** Where the terms link goes; without it the terms notice is not rendered. */
  termsHref?: string
}
