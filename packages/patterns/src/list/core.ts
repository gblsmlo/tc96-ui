import type { useRender } from '@base-ui/react/use-render'
import type { ReactNode } from 'react'

/**
 * Row looks: `outline` draws its own border and radius; `plain` draws none,
 * for a list that draws the border and the dividers; `grouped` joins the rows
 * of one parent in one frame with a line between them, and needs a parent with
 * no gap. In a `ul`, each row is the item: `render={<li />}`.
 */
export const listVariants = ['outline', 'plain', 'grouped'] as const

export type ListVariant = (typeof listVariants)[number]

/** Props of `List`. */
export interface ListProps {
  /**
   * Content at the end of the row: buttons, a menu, a chevron or the `Radio`
   * or `Checkbox` of a choice. Never shrinks.
   */
  actions?: ReactNode
  /** Classes merged after the row classes. */
  className?: string
  /** Secondary text under the title; clamps at two lines. */
  description?: ReactNode
  /** Icon drawn inside the 32px `IconFrame`; ignored when `media` is set. */
  icon?: ReactNode
  /** Color of the icon and its frame; omitted keeps the muted frame. */
  iconColor?: string
  /**
   * Content before the icon or `media`, such as a `Radio` or `Checkbox` of a
   * choice row.
   */
  leading?: ReactNode
  /**
   * Node that replaces the icon frame, such as an `Avatar`; the consumer
   * sizes it to 32px.
   */
  media?: ReactNode
  /**
   * Element or component rendered as the row root: a `div` by default, an
   * `a` or `button` for a whole-row target, a `label` for a choice.
   */
  render?: useRender.ComponentProps<'div'>['render']
  /**
   * Primary text of the row; truncates before the description or the
   * actions.
   */
  title: ReactNode
  /** Look of the row; see `listVariants`. */
  variant?: ListVariant
}
