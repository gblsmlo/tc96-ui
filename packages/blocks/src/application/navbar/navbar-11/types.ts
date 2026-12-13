import type { ReactNode } from 'react'

export interface Navbar11Section {
  id: string
  label: string
}

export interface Navbar11Source {
  id: string
  label: string
}

export interface Navbar11User {
  email?: string
  image?: string
  name: string
}

/**
 * User-visible and screen-reader strings of Navbar11; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar11Labels {
  account: string
  sectionNavigation: string
  sourceGroup: string
  sourceTrigger: (source: string) => string
}

export interface Navbar11Props {
  /** Extra classes merged onto the root element. */
  className?: string
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar11Labels>
  /** Brand mark rendered before the name. */
  logo?: ReactNode
  /** Menu items listed after the user in the avatar menu. */
  menu?: ReactNode
  /** Product name shown next to the logo. */
  name: string
  /**
   * Called with the id of the section the user picks; the tabs render only
   * with `sections`.
   */
  onSectionChange?: (id: string) => void
  /** Called with the id of the source the user picks. */
  onSourceChange?: (id: string) => void
  /** Id of the selected section tab. */
  section?: string
  /** Sections rendered as tabs. */
  sections?: Navbar11Section[]
  /** Id of the checked source. */
  source?: string
  /** Sources to choose from; the switcher is hidden when empty. */
  sources?: Navbar11Source[]
  /**
   * Signed-in user shown in the avatar menu; the menu is hidden when omitted.
   */
  user?: Navbar11User
  /** Version text shown in a badge; hidden when omitted. */
  version?: string
}
