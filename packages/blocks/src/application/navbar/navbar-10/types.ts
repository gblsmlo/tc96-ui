import type { ReactNode } from 'react'

export type Navbar10Method = 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT'

export interface Navbar10Service {
  id: string
  label: string
}

export interface Navbar10User {
  email?: string
  image?: string
  name: string
}

export interface Navbar10Request {
  method: Navbar10Method
  path: string
}

/**
 * User-visible and screen-reader strings of Navbar10; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar10Labels {
  account: string
  method: string
  path: string
  pathPlaceholder: string
  request: string
  send: string
  service: string
  serviceTrigger: (name: string) => string
}

export interface Navbar10Props {
  /** Extra classes merged onto the root element. */
  className?: string
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar10Labels>
  /** Brand mark rendered before the name. */
  logo?: ReactNode
  /**
   * Menu items (`MenuItem`, `MenuSeparator`) rendered in the overflow or
   * account menu; the trigger is hidden when omitted.
   */
  menu?: ReactNode
  /** HTTP method shown in the request bar. */
  method?: Navbar10Method
  /** Product name shown next to the logo. */
  name: string
  /** Called with the method the user picks. */
  onMethodChange?: (method: Navbar10Method) => void
  /** Called with the path text as the user types. */
  onPathChange?: (path: string) => void
  /**
   * Called with the request (method and path) on submit; the request form
   * renders only when provided.
   */
  onSend?: (request: Navbar10Request) => void
  /** Called with the id of the service the user picks. */
  onServiceChange?: (id: string) => void
  /** Request path shown in the monospace input. */
  path?: string
  /** Disables the send button and blocks submitting with Enter. */
  sending?: boolean
  /** Id of the selected service. */
  service?: string
  /** Services to choose from; the switcher is hidden when omitted. */
  services?: Navbar10Service[]
  /**
   * Signed-in user shown in the account menu; the menu is hidden when omitted.
   */
  user?: Navbar10User
}
