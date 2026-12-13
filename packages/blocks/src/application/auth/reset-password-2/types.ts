import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
  AuthNewPasswordLabels,
  AuthPasswordSuggestion,
} from '../shared/types'

export interface ResetPassword2Values {
  password: string
}

export interface ResetPassword2Labels
  extends Pick<
      AuthCommonLabels,
      'errorTitle' | 'hidePassword' | 'showPassword'
    >,
    AuthNewPasswordLabels {
  backToLogin: string
  description: string
  expiredDescription: string
  expiredTitle: string
  expiringSoon: string
  linkExpiresIn: (time: string) => string
  newPassword: string
  requestNewLink: string
  requestNewLinkIn: (time: string) => string
  submit: string
  title: string
}

export interface ResetPassword2Props
  extends AuthBaseProps<ResetPassword2Labels> {
  /**
   * Seconds left before the reset link expires; 0 shows the expired state and
   * without it no timer is shown.
   */
  expiresIn?: number
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<ResetPassword2Values>
  /** Where the link to sign in goes; without it the link is not rendered. */
  loginHref?: string
  /**
   * Called when the user asks for a new reset link after the current one
   * expired; without it the request is not rendered.
   */
  onRequestNewLink?: () => void
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: ResetPassword2Values) => void
  /** Minimum length the new password must have. */
  passwordMinLength?: number
  /**
   * Character types listed as live feedback under the new password; empty hides
   * the list.
   */
  passwordSuggestions?: AuthPasswordSuggestion[]
  /**
   * Seconds left before a new link can be requested; 0 enables the request. The
   * consumer runs the countdown.
   */
  requestNewLinkIn?: number
}
