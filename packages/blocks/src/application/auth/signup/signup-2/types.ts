import type {
  AuthCommonLabels,
  AuthFieldErrors,
  AuthNewPasswordLabels,
  AuthPasswordSuggestion,
} from '../../shared/types'

export interface Signup2Values {
  name: string
  email: string
  password: string
}

export interface Signup2Labels
  extends
    Pick<
      AuthCommonLabels,
      'email' | 'errorTitle' | 'hidePassword' | 'password' | 'showPassword'
    >,
    AuthNewPasswordLabels {
  description: string
  name: string
  submit: string
  title: string
}

export interface Signup2Props {
  /**
   * Message shown in an error Alert above the form; the first invalid control
   * or the alert takes focus when it appears.
   */
  error?: string
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Signup2Values>
  /**
   * Overrides the default (Portuguese) labels; a key left out keeps its
   * default.
   */
  labels?: Partial<Signup2Labels>
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: Signup2Values) => void
  /** Minimum length the new password must have. */
  passwordMinLength?: number
  /**
   * Character types listed as live feedback under the new password; empty hides
   * the list.
   */
  passwordSuggestions?: AuthPasswordSuggestion[]
  /**
   * True while the consumer submits: disables the submit button with a loading
   * state and ignores another submit.
   */
  pending?: boolean
}
