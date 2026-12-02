import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
  AuthProvider,
} from '../shared/types'

export interface Login4Values {
  email: string
}

export interface Login4Labels
  extends Pick<
    AuthCommonLabels,
    | 'email'
    | 'errorTitle'
    | 'providerContinue'
    | 'providersGroup'
    | 'providersSeparator'
  > {
  description: string
  didNotReceive: string
  passwordLogin: string
  resend: string
  resendIn: (seconds: number) => string
  sentDescription: (destination?: string) => string
  sentTitle: string
  submit: string
  title: string
}

export interface Login4Props extends AuthBaseProps<Login4Labels> {
  /**
   * E-mail the link or code was sent to, named in the description; without it
   * the text is generic.
   */
  destination?: string
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Login4Values>
  /** Called with the `id` of the provider button the user chose. */
  onProviderSelect?: (id: string) => void
  /**
   * Called when the user asks to send the link or code again; without it the
   * resend is not rendered.
   */
  onResend?: () => void
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: Login4Values) => void
  /**
   * Where the link to sign in with a password goes; without it the link is not
   * rendered.
   */
  passwordLoginHref?: string
  /**
   * Providers offered as buttons above the form; none renders no buttons and no
   * separator.
   */
  providers?: AuthProvider[]
  /**
   * Seconds left before the resend is available; 0 enables it. The consumer
   * runs the countdown.
   */
  resendIn?: number
  /** Replaces the form with the confirmation message. */
  sent?: boolean
}
