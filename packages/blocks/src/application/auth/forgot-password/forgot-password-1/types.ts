import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
} from '../../shared/types'

export interface ForgotPassword1Values {
  email: string
}

export interface ForgotPassword1Labels extends Pick<
  AuthCommonLabels,
  'email' | 'errorTitle'
> {
  backToLogin: string
  description: string
  didNotReceive: string
  resend: string
  resendIn: (seconds: number) => string
  sentDescription: (destination?: string) => string
  sentTitle: string
  submit: string
  title: string
}

export interface ForgotPassword1Props extends AuthBaseProps<ForgotPassword1Labels> {
  /**
   * E-mail the link or code was sent to, named in the description; without it
   * the text is generic.
   */
  destination?: string
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<ForgotPassword1Values>
  /** Where the link to sign in goes; without it the link is not rendered. */
  loginHref?: string
  /**
   * Called when the user asks to send the link or code again; without it the
   * resend is not rendered.
   */
  onResend?: () => void
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: ForgotPassword1Values) => void
  /**
   * Seconds left before the resend is available; 0 enables it. The consumer
   * runs the countdown.
   */
  resendIn?: number
  /** Replaces the form with the confirmation message. */
  sent?: boolean
}
