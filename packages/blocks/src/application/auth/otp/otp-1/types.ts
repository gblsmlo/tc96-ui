import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
} from '../../shared/types'

export interface Otp1Values {
  code: string
}

export interface Otp1Labels extends Pick<AuthCommonLabels, 'errorTitle'> {
  code: string
  description: (length: number, destination?: string) => string
  didNotReceive: string
  digit: (position: number, total: number) => string
  resend: string
  resendIn: (seconds: number) => string
  submit: string
  title: string
}

export interface Otp1Props extends AuthBaseProps<Otp1Labels> {
  /**
   * E-mail the link or code was sent to, named in the description; without it
   * the text is generic.
   */
  destination?: string
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Otp1Values>
  /** Number of digits of the code. */
  length?: number
  /** Called with the code as soon as every digit is filled. */
  onComplete?: (code: string) => void
  /**
   * Called when the user asks to send the link or code again; without it the
   * resend is not rendered.
   */
  onResend?: () => void
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: Otp1Values) => void
  /**
   * Seconds left before the resend is available; 0 enables it. The consumer
   * runs the countdown.
   */
  resendIn?: number
}
