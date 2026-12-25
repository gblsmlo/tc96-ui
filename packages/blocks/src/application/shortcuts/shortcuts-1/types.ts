import type { Icon } from '@phosphor-icons/react'
import type { RenderLink } from '@tc96/primitives/render-anchor'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

export interface Shortcuts1Shortcut {
  description: string
  href?: string
  icon: Icon
  id: string
  title: string
}

/** Texts of `Shortcuts1`; every key has an English default. */
export interface Shortcuts1Labels extends WidgetLoadLabels {
  emptyDescription: string
  emptyTitle: string
  title: string
}

/** Props of `Shortcuts1`; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface Shortcuts1Props extends WidgetLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Shortcuts1Labels>
  /** Called with the shortcut id when a shortcut without `href` is pressed. */
  onSelect?: (shortcutId: string) => void
  /** Renders the link element of a shortcut with `href`. Defaults to a plain anchor; pass the router's link to navigate client-side. */
  renderLink?: RenderLink
  /** Shortcuts in display order; an empty list renders the empty state. */
  shortcuts: readonly Shortcuts1Shortcut[]
}
