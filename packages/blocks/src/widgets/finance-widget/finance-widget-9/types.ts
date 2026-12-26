import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
  WidgetProps,
} from '@tc96/patterns/widgets/shared/widget'

/** One point of the balance chart. */
export interface BalancePoint {
  /** Axis and tooltip label of the point. */
  label: string
  /** Balance at the point. */
  value: number
}

/** Texts of `FinanceWidget9`; every key left out has an English default or is not shown. */
export interface FinanceWidget9Labels extends WidgetLoadLabels {
  /** Caption next to the trend badge. */
  change?: ReactNode
  /** Accessible name of the chart. Defaults to the title when it is a string, else `Chart`. */
  chart?: string
  /** Text shown when there are no points; without it an empty chart is drawn. */
  empty?: ReactNode
  /** Words screen readers hear before the change. Defaults to `Up`, `No change` and `Down`. */
  trend?: TrendIndicatorLabels
}

/** Props of `FinanceWidget9`. */
export interface FinanceWidget9Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a `WidgetPeriodToggle`, a link or a menu. */
  action?: ReactNode
  /** Change of the balance as a ratio (`0.0044`); the trend badge is hidden when omitted. */
  change?: number
  /** Intl formatting options for the change. Defaults to a percentage. */
  changeFormat?: AmountFormatOptions
  /** Chart color. Defaults to `var(--chart-1)`. */
  color?: string
  /** Chart points in order. */
  data: readonly BalancePoint[]
  /** Scale of the card and of the value. Defaults to `comfortable`. */
  density?: WidgetProps['density']
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /** Chart height in pixels. Defaults to 160. */
  height?: number
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget9Labels>
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Current balance shown above the chart. */
  value: number
}
