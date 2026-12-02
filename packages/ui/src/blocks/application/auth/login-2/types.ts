import type { AuthCommonLabels, AuthFieldErrors } from '../shared/types'

export interface Login2Values {
  email: string
  password: string
}

export interface Login2Labels
  extends Pick<
    AuthCommonLabels,
    'email' | 'errorTitle' | 'hidePassword' | 'password' | 'showPassword'
  > {
  description: string
  submit: string
  title: string
}

export interface Login2Props {
  /**
   * Message shown in an error Alert above the form; the first invalid control
   * or the alert takes focus when it appears.
   */
  error?: string
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Login2Values>
  /**
   * Overrides the default (Portuguese) labels; a key left out keeps its
   * default.
   */
  labels?: Partial<Login2Labels>
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: Login2Values) => void
  /**
   * True while the consumer submits: disables the submit button with a loading
   * state and ignores another submit.
   */
  pending?: boolean
}
