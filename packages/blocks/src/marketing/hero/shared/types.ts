import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'

export type HeroRenderLink = RenderLink

export interface HeroAction {
  /** With it the action is a link; without it, a button that reports `onAction`. */
  href?: string
  /** Decorative icon before the label. */
  icon?: ReactNode
  id: string
  label: string
}

export interface HeroActionProps {
  /** Calls to action in display order; the first one is the filled button. */
  actions?: readonly HeroAction[]
  /** Called with the action id by an action without `href`; without it those actions are not rendered. */
  onAction?: (actionId: string) => void
  /** Builds the element of each link from its `href`. Defaults to a plain anchor. */
  renderLink?: HeroRenderLink
}
