import type { ReactNode } from 'react'
import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
  AuthProvider,
} from '../../shared/types'

export interface Signup3Values {
  email: string
  password: string
}

export interface Signup3Labels extends AuthCommonLabels {
  brandsGroup: string
  description: string
  hasAccount: string
  heading: ReactNode
  login: string
  passwordPlaceholder: string
  pitch: string
  privacy: string
  submit: string
  terms: string
  termsAnd: string
  termsLead: string
  title: string
}

export interface Signup3Props extends AuthBaseProps<Signup3Labels> {
  /** Short text of the badge shown above the heading. */
  badge?: string
  /** Brand strip shown at the bottom, such as customer names or logos. */
  brands?: ReactNode
  /** Accessible label of the brand strip. */
  brandsLabel?: string
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Signup3Values>
  /** Where the link to sign in goes; without it the link is not rendered. */
  loginHref?: string
  /** Called with the `id` of the provider button the user chose. */
  onProviderSelect?: (id: string) => void
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: Signup3Values) => void
  /** Minimum length the new password must have. */
  passwordMinLength?: number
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
