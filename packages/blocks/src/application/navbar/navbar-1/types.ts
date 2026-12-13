import type { ReactNode } from 'react'
import type {
  NavbarBreadcrumbItem,
  NavbarPerson,
  NavbarRenderLink,
} from '../shared/types'

/**
 * User-visible and screen-reader strings of Navbar1; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar1Labels {
  breadcrumb: string
  collaborators: (count: number) => string
  menu: string
  share: string
}

export interface Navbar1Props {
  /**
   * Trail shown at the start of the bar; the last item is the current page.
   */
  breadcrumbs: NavbarBreadcrumbItem[]
  /** Extra classes merged onto the root element. */
  className?: string
  /**
   * People shown as an avatar stack; the stack is hidden when empty or
   * omitted.
   */
  collaborators?: NavbarPerson[]
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar1Labels>
  /**
   * Menu items rendered in the overflow menu; the trigger is hidden when
   * omitted.
   */
  menu?: ReactNode
  /**
   * Called when the share button is pressed; the button renders only when
   * provided.
   */
  onShare?: () => void
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: NavbarRenderLink
  /** Content rendered before the collaborators, such as a status badge. */
  status?: ReactNode
}
