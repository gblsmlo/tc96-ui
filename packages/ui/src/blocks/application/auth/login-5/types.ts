import type { ReactNode } from 'react'
import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
} from '../shared/types'

export interface Login5Method {
  icon?: ReactNode
  id: string
  label: string
}

export type Login5EmailMethod = 'email'

export interface Login5Values {
  email: string
  password: string
}

export interface Login5Labels
  extends Pick<
    AuthCommonLabels,
    'email' | 'errorTitle' | 'hidePassword' | 'password' | 'showPassword'
  > {
  backToMethods: string
  description: string
  emailDescription: string
  emailMethod: string
  emailTitle: string
  forgotPassword: string
  methodsGroup: string
  noAccount: string
  signup: string
  submit: string
  title: string
}

export interface Login5Props extends AuthBaseProps<Login5Labels> {
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Login5Values>
  /**
   * Where the link to recover the password goes; without it the link is not
   * rendered.
   */
  forgotPasswordHref?: string
  /**
   * Method the user chose; 'email' shows the e-mail and password form and
   * undefined shows the list of methods.
   */
  method?: Login5EmailMethod
  /** Sign-in methods offered as buttons on the first step. */
  methods: Login5Method[]
  /** Called with the `id` of the method button the user chose. */
  onMethod: (id: string) => void
  /**
   * Called with 'email' when the user picks the e-mail method and with
   * undefined when they go back to the list.
   */
  onMethodChange?: (method: Login5EmailMethod | undefined) => void
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: Login5Values) => void
  /** Where the link to sign up goes; without it the link is not rendered. */
  signupHref?: string
}
