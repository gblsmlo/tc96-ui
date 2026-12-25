import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** One period of the cash flow chart. */
export interface CashFlowPoint {
  /** Total spent in the period. */
  expenses: number
  /** Total received in the period. */
  income: number
  /** Axis and tooltip label of the period. */
  label: string
}

/** Texts of `FinanceWidget2`; every key has an English default. */
export interface FinanceWidget2Labels extends WidgetLoadLabels {
  /** Accessible name of the chart. Defaults to the title when it is a string, else `Chart`. */
  chart?: string
  /** Text shown when there are no periods. */
  empty: ReactNode
  /** Name of the expenses series. */
  expenses: string
  /** Name of the income series. */
  income: string
  /** Name of the net result. */
  net: ReactNode
}

/** Props of `FinanceWidget2`. */
export interface FinanceWidget2Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a `WidgetPeriodToggle`, a link or a menu. */
  action?: ReactNode
  /** Periods in chart order. */
  data: readonly CashFlowPoint[]
  /** Bar color of the expenses. Defaults to `var(--chart-2)`. */
  expensesColor?: string
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /** Chart height in pixels. Defaults to 160. */
  height?: number
  /** Bar color of the income. Defaults to `var(--chart-1)`. */
  incomeColor?: string
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget2Labels>
}
