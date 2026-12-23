import type { Icon } from '@phosphor-icons/react'
import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { CardLoadLabels, CardLoadProps } from '../shared/types'

export interface Card5Shortcut {
  description: string
  href?: string
  icon: Icon
  id: string
  title: string
}

/** Texts of `Card5`; every key has an English default. */
export interface Card5Labels extends CardLoadLabels {
  emptyDescription: string
  emptyTitle: string
  title: string
}

/** Props of `Card5`; `pending`, `error` and `onRetry` come from the shared card load state. */
export interface Card5Props extends CardLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Card5Labels>
  /** Called with the shortcut id when a shortcut without `href` is pressed. */
  onSelect?: (shortcutId: string) => void
  /** Renders the link element of a shortcut with `href`. Defaults to a plain anchor; pass the router's link to navigate client-side. */
  renderLink?: RenderLink
  /** Shortcuts in display order; an empty list renders the empty state. */
  shortcuts: readonly Card5Shortcut[]
}
