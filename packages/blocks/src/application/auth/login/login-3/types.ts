import type { ReactNode } from 'react'
import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
  AuthProvider,
} from '../../shared/types'

export interface Login3Values {
  email: string
  password: string
  remember: boolean
}

export interface Login3Labels extends AuthCommonLabels {
  asideLabel: string
  description: string
  forgotPassword: string
  noAccount: string
  remember: string
  signup: string
  submit: string
  title: string
}

export interface Login3Props extends AuthBaseProps<Login3Labels> {
  /**
   * Content of the column beside the form (a testimonial, an image), hidden on
   * small screens.
   */
  aside?: ReactNode
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Login3Values>
  /**
   * Where the link to recover the password goes; without it the link is not
   * rendered.
   */
  forgotPasswordHref?: string
  /** Called with the `id` of the provider button the user chose. */
  onProviderSelect?: (id: string) => void
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: Login3Values) => void
  /**
   * Providers offered as buttons above the form; none renders no buttons and no
   * separator.
   */
  providers?: AuthProvider[]
  /** Where the link to sign up goes; without it the link is not rendered. */
  signupHref?: string
}
