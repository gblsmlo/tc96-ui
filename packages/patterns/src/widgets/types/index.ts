import type { StateSurfaceProps } from '../../state-surface/core'

/** Direction of a change, derived from the sign of its value. */
export type TrendDirection = 'down' | 'flat' | 'up'

/** One choice in a widget period toggle. */
export interface WidgetPeriodOption<TPeriod extends string = string> {
  /** Text shown on the toggle item. */
  label: string
  /** Identifier passed to `onValueChange` when the item is selected. */
  value: TPeriod
}

/** Semantic color taken from the consumer theme. */
export type WidgetTone = 'destructive' | 'info' | 'success' | 'warning'

/** `inverted` draws a surface in the dark palette of the theme. */
export type WidgetSurfaceTone = 'default' | 'inverted'

/** The empty state of a `Widget` drawn as a surface: a title, a description and the kind, `empty` by default or `no-result` when a filter hides every item. */
export interface WidgetEmptySurface extends Pick<
  StateSurfaceProps,
  'description' | 'title'
> {
  kind?: 'empty' | 'no-result'
}
