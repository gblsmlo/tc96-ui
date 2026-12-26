import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetExpandProps } from '../../shared/expandable-list'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
  WidgetProps,
} from '@tc96/patterns/widgets/shared/widget'

/** One asset of the list. */
export interface FinanceWidget10Asset {
  /** Signed change in the period, shown as a badge that says up or down; a ratio unless `changeFormat` says otherwise. */
  change?: number
  /** Leading icon or logo of the asset. */
  icon?: ReactNode
  /** Stable key of the asset. */
  id: string
  /** Secondary information on the end side. */
  meta?: ReactNode
  /** Asset name. */
  name: ReactNode
  /** Value of the asset, already formatted. */
  value: ReactNode
}

/** Texts of `FinanceWidget10`; every key left out has an English default or is not shown. */
export interface FinanceWidget10Labels extends WidgetLoadLabels {
  /** Text shown when there are no assets; without it the list is empty. */
  empty?: ReactNode
  /** Accessible name of the list. */
  list?: string
  /** Words before each change, read by screen readers. */
  trend?: TrendIndicatorLabels
}

/** Props of `FinanceWidget10`. */
export interface FinanceWidget10Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a `WidgetPeriodToggle`, a link or a menu. */
  action?: ReactNode
  /** Assets in display order. */
  assets: readonly FinanceWidget10Asset[]
  /** Intl formatting options of the changes; a percentage when omitted. */
  changeFormat?: AmountFormatOptions
  /** Scale of the card. Defaults to `comfortable`. */
  density?: WidgetProps['density']
  /** Collapse settings of the list. */
  expand?: WidgetExpandProps
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget10Labels>
  /** Card heading; also names the card region. */
  title: ReactNode
}
