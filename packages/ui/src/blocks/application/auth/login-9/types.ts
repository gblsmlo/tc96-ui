import type { ReactNode } from 'react'
import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
  AuthProvider,
} from '../shared/types'

export interface Login9Values {
  email: string
}

export interface Login9TestimonialAuthor {
  avatarFallback: string
  avatarSrc?: string
  name: string
  role?: string
}

export interface Login9Testimonial {
  author: Login9TestimonialAuthor
  quote: string
  rating?: number
}

export interface Login9Labels
  extends Pick<
    AuthCommonLabels,
    | 'email'
    | 'errorTitle'
    | 'providerContinue'
    | 'providersGroup'
    | 'providersSeparator'
  > {
  asideLabel: string
  description: string
  emailHint: string
  rating: (stars: number) => string
  submit: string
  title: string
}

export interface Login9Props extends AuthBaseProps<Login9Labels> {
  /** Brand strip shown at the bottom, such as customer names or logos. */
  brands?: ReactNode
  /** Accessible label of the brand strip. */
  brandsLabel?: string
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Login9Values>
  /** Called with the `id` of the provider button the user chose. */
  onProviderSelect?: (id: string) => void
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: Login9Values) => void
  /**
   * Providers offered as buttons above the form; none renders no buttons and no
   * separator.
   */
  providers?: AuthProvider[]
  /** Quote, author and optional star rating shown in the aside. */
  testimonial?: Login9Testimonial
}
