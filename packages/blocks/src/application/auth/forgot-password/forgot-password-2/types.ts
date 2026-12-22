import type { AuthCommonLabels, AuthFieldErrors } from '../../shared/types'

export interface ForgotPassword2Values {
  email: string
}

export interface ForgotPassword2Labels extends Pick<
  AuthCommonLabels,
  'email' | 'errorTitle'
> {
  description: string
  sentDescription: (destination?: string) => string
  sentTitle: string
  submit: string
  title: string
}

export interface ForgotPassword2Props {
  /**
   * E-mail the link or code was sent to, named in the description; without it
   * the text is generic.
   */
  destination?: string
  /**
   * Message shown in an error Alert above the form; the first invalid control
   * or the alert takes focus when it appears.
   */
  error?: string
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<ForgotPassword2Values>
  /**
   * Overrides the default (Portuguese) labels; a key left out keeps its
   * default.
   */
  labels?: Partial<ForgotPassword2Labels>
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: ForgotPassword2Values) => void
  /**
   * True while the consumer submits: disables the submit button with a loading
   * state and ignores another submit.
   */
  pending?: boolean
  /** Replaces the form with the confirmation message. */
  sent?: boolean
}
