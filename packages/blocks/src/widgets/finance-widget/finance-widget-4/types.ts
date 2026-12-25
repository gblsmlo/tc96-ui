import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type { MarketShareSegment } from '../shared/share-bar'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** Texts of `FinanceWidget4`; every key has an English default. */
export interface FinanceWidget4Labels extends WidgetLoadLabels {
  /** Text shown when there are no segments. */
  empty: ReactNode
  /** Words screen readers hear before the change. Defaults to `Up`, `No change` and `Down`. */
  trend?: TrendIndicatorLabels
}

/** Props of `FinanceWidget4`. */
export interface FinanceWidget4Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a `WidgetPeriodToggle`, a link or a menu. */
  action?: ReactNode
  /** Content below the bar, usually an `AssetList`. */
  children?: ReactNode
  /**
   * Intl formatting options for the segment changes. Defaults to a percentage.
   */
  changeFormat?: AmountFormatOptions
  /** Caption under the end of the bar. */
  endLabel?: ReactNode
  /** Locale used for the share announced to screen readers. */
  locale?: string
  /** Segments in display order. */
  segments: readonly MarketShareSegment[]
  /** Caption under the start of the bar. */
  startLabel?: ReactNode
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget4Labels>
}
