import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'

export type Navbar9BranchKind = 'branch' | 'deploy' | 'tag'

export interface Navbar9PathItem {
  href?: string
  id: string
  label: string
}

export interface Navbar9Branch {
  default?: boolean
  id: string
  kind?: Navbar9BranchKind
  label: string
}

/**
 * User-visible and screen-reader strings of Navbar9; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar9Labels {
  branchTrigger: (branch: string) => string
  defaultBadge: string
  kinds: Record<Navbar9BranchKind, string>
  path: string
  run: string
  running: string
  share: string
}

export interface Navbar9Props {
  /** Id of the active branch, tag or deploy. */
  branch?: string
  /**
   * Refs listed in the picker, grouped by kind; the picker is hidden when
   * omitted.
   */
  branches?: Navbar9Branch[]
  /** Extra classes merged onto the root element. */
  className?: string
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar9Labels>
  /** Mark rendered before the name. */
  logo?: ReactNode
  /** Product name shown at the start of the bar. */
  name: string
  /** Called with the id of the ref the user picks. */
  onBranchChange?: (branchId: string) => void
  /**
   * Called when the run button is pressed; the button renders only when
   * provided.
   */
  onRun?: () => void
  /**
   * Called when the share button is pressed; the button renders only when
   * provided.
   */
  onShare?: () => void
  /**
   * Repository path shown after the name; the last item is the current page.
   */
  path: Navbar9PathItem[]
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /** Disables the run button and swaps its text for the running label. */
  running?: boolean
}
