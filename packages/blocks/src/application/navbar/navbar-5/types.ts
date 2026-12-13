import type { RenderLink } from '@tc96/primitives/render-anchor'

export type Navbar5Status = 'changed' | 'draft' | 'published'

export interface Navbar5Crumb {
  href?: string
  id: string
  label: string
}

export interface Navbar5Person {
  id: string
  image?: string
  name: string
}

export interface Navbar5Action {
  destructive?: boolean
  id: string
  label: string
}

/**
 * User-visible and screen-reader strings of Navbar5; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar5Labels {
  breadcrumb: string
  overflow: (count: number) => string
  people: string
  publish: string
  publishActions: string
  status: Record<Navbar5Status, string>
}

export interface Navbar5Props {
  /** Extra publish actions listed in the menu next to the publish button. */
  actions?: Navbar5Action[]
  /**
   * Trail shown at the start of the bar; the last item is the current page.
   */
  breadcrumb: Navbar5Crumb[]
  /** Extra classes merged onto the root element. */
  className?: string
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar5Labels>
  /** How many avatars show before the rest collapses into a +N counter. */
  maxPeople?: number
  /**
   * Called when the publish button is pressed; the button renders only when
   * provided.
   */
  onPublish?: () => void
  /**
   * Called with the id of the publish action the user picks; the menu renders
   * only with `actions`.
   */
  onPublishAction?: (id: string) => void
  /** Disables the publish button and the menu trigger. */
  pending?: boolean
  /** People shown as an avatar stack. */
  people?: Navbar5Person[]
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /**
   * Publication state shown as a badge and used to label the publish button.
   */
  status: Navbar5Status
}
