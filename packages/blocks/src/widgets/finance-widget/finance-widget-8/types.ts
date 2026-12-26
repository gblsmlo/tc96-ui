import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
  WidgetProps,
} from '@tc96/patterns/widgets/shared/widget'

/** Texts of `FinanceWidget8`; every key has an English default. */
export interface FinanceWidget8Labels extends WidgetLoadLabels {
  /** Words screen readers hear before the change. Defaults to `Up`, `No change` and `Down`. */
  trend?: TrendIndicatorLabels
}

/** Props of `FinanceWidget8`. */
export interface FinanceWidget8Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Change of the value as a ratio (`0.0044`); the trend badge is hidden when omitted. */
  change?: number
  /** Intl formatting options for the change. Defaults to a percentage. */
  changeFormat?: AmountFormatOptions
  /** Scale of the card and of the value. Defaults to `comfortable`. */
  density?: WidgetProps['density']
  /** Intl formatting options for the value. */
  format?: AmountFormatOptions
  /** Icon or logo shown at the start of the card. */
  icon?: ReactNode
  /** Caption above the value. */
  label: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget8Labels>
  /** Asset name; names the card region together with the symbol. */
  name: ReactNode
  /** Ticker shown after the name. */
  symbol?: ReactNode
  /** `inverted` renders the card with the dark palette of the theme. Defaults to `default`. */
  tone?: WidgetProps['tone']
  /** Current value of the asset. */
  value: number
}
