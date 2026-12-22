import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
  AuthProvider,
} from '../../shared/types'

export interface Login7Values {
  email: string
  password: string
}

export interface Login7FooterLink {
  href: string
  label: string
}

export interface Login7Labels extends AuthCommonLabels {
  description: string
  footerLinksLabel: string
  forgotPassword: string
  noAccount: string
  signup: string
  submit: string
  title: string
}

export interface Login7Props extends AuthBaseProps<Login7Labels> {
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Login7Values>
  /** Links shown in the page footer. */
  footerLinks?: Login7FooterLink[]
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
  onSubmit: (values: Login7Values) => void
  /**
   * Providers offered as buttons above the form; none renders no buttons and no
   * separator.
   */
  providers?: AuthProvider[]
  /** Where the link to sign up goes; without it the link is not rendered. */
  signupHref?: string
}
