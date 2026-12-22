import type { ReactNode } from 'react'
import type {
  AuthBaseProps,
  AuthCommonLabels,
  AuthFieldErrors,
  AuthProvider,
} from '../../shared/types'

export interface Login10Values {
  email: string
  password: string
}

export interface Login10Testimonial {
  avatar?: ReactNode
  name: string
  quote: string
  role: string
}

export interface Login10FooterLink {
  href: string
  label: string
}

export interface Login10Labels extends AuthCommonLabels {
  asideDescription: string
  asideHeading: string
  asideLabel: string
  description: string
  footerLinks: string
  forgotPassword: string
  noAccount: string
  showTestimonial: (name: string) => string
  signup: string
  submit: string
  testimonials: string
  title: string
}

export interface Login10Props extends AuthBaseProps<Login10Labels> {
  /** Copyright line in the footer. */
  copyright?: string
  /**
   * Error message per field, matched to the field by name; each one shows under
   * its field and the first invalid control takes focus.
   */
  fieldErrors?: AuthFieldErrors<Login10Values>
  /** Links shown in the page footer. */
  footerLinks?: Login10FooterLink[]
  /**
   * Where the link to recover the password goes; without it the link is not
   * rendered.
   */
  forgotPasswordHref?: string
  /** Called with the `id` of the provider button the user chose. */
  onProviderSelect?: (id: string) => void
  /**
   * Called with the form values after the browser validates them; never called
   * while `pending`.
   */
  onSubmit: (values: Login10Values) => void
  /** Social-proof line shown in the aside. */
  proof?: string
  /**
   * Providers offered as buttons above the form; none renders no buttons and no
   * separator.
   */
  providers?: AuthProvider[]
  /** Star rating element shown in the aside. */
  rating?: ReactNode
  /** Where the link to sign up goes; without it the link is not rendered. */
  signupHref?: string
  /** Testimonials the aside rotates through. */
  testimonials?: Login10Testimonial[]
}
