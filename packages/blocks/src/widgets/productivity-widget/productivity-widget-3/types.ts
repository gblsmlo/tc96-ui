import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetStat } from '@tc96/patterns/widgets/shared/stat-list'
import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** One bar of the task progress chart. */
export interface TaskProgressPoint {
  /** Axis and tooltip label of the bar. */
  label: string
  /** Value of the bar. */
  value: number
}

/** Texts of `ProductivityWidget3`; every key has an English default. */
export interface ProductivityWidget3Labels extends WidgetLoadLabels {
  /** Accessible name of the chart. Defaults to the title when it is a string, else `Chart`. */
  chart?: string
  /** Text shown when there are no data. */
  empty: ReactNode
  /** Words screen readers hear before the change. Defaults to `Up`, `No change` and `Down`. */
  trend?: TrendIndicatorLabels
}

/** Props of `ProductivityWidget3`. */
export interface ProductivityWidget3Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a `WidgetPeriodToggle`, a link or a menu. */
  action?: ReactNode
  /**
   * Change as a ratio (`0.0044`); the trend badge is hidden when omitted.
   * Shown in the header, or in the card body when there is an `action`.
   */
  change?: number
  /** Intl formatting options for the change. Defaults to a percentage. */
  changeFormat?: AmountFormatOptions
  /** Caption next to the trend badge. */
  changeLabel?: ReactNode
  /** Bar color. Defaults to `var(--chart-1)`. */
  color?: string
  /** Bars in chart order. */
  data: readonly TaskProgressPoint[]
  /** Intl formatting options for the tooltip values. */
  format?: AmountFormatOptions
  /** Chart height in pixels. Defaults to 140. */
  height?: number
  /** Figures shown under the chart. */
  stats?: readonly WidgetStat[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /**
   * `inverted` renders the card with the dark palette of the theme. Defaults
   * to `default`.
   */
  tone?: 'default' | 'inverted'
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<ProductivityWidget3Labels>
}
