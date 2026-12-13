import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
  AuthNewPasswordLabels,
  AuthPasswordSuggestion,
} from '../shared/types'

export interface ResetPasswordValues {
  password: string
}

export interface ResetPasswordLabels
  extends Pick<
      AuthCommonLabels,
      'errorTitle' | 'hidePassword' | 'showPassword'
    >,
    AuthNewPasswordLabels {
  backToLogin: string
  description: string
  newPassword: string
  submit: string
  title: string
}

export interface ResetPasswordProps extends AuthBaseProps<ResetPasswordLabels> {
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<ResetPasswordValues>
  /** Where the link to sign in goes; without it the link is not rendered. */
  loginHref?: string
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: ResetPasswordValues) => void
  /** Minimum length the new password must have. */
  passwordMinLength?: number
  /**
   * Character types listed as live feedback under the new password; empty hides
   * the list.
   */
  passwordSuggestions?: AuthPasswordSuggestion[]
}
