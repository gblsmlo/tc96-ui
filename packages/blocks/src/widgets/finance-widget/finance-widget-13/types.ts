import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'

/** The plan the person settled on. */
export interface FinanceWidget13Plan {
  /** Month the goal ends, as the first day of it (`YYYY-MM-01`). */
  endsOn: string
  /** Amount to put aside in each month. */
  monthly: number
  /** Number of months, this one left out. */
  months: number
}

/** Texts of `FinanceWidget13`; every key has an English default. */
export interface FinanceWidget13Labels extends WidgetLoadLabels {
  /** Notice when the month fits in the money usually free; `{free}` is that money. */
  fits: string
  /** Name of the slider. */
  months: string
  /** Notice when the month does not fit; `{amount}` is what is missing and `{free}` the money usually free. */
  over: string
  /** Text under the amount; `{month}` is the month the goal ends. */
  perMonth: string
  /** Text of the button that keeps the plan. */
  save: string
  /** What the goal already has; `{saved}` and `{target}` are amounts. */
  saved: string
}

/** Props of `FinanceWidget13`. */
export interface FinanceWidget13Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link. */
  action?: ReactNode
  /** Months the slider starts at. Defaults to 12. */
  defaultMonths?: number
  /** Intl formatting options for the amounts. Defaults to a currency with no cents. */
  format?: AmountFormatOptions
  /** Money usually free in a month; the amount is compared with it. */
  freeMonthly?: number
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget13Labels>
  /** Most months the slider offers. Defaults to 24. */
  maxMonths?: number
  /** Called with the plan on screen; without it there is no button. */
  onSave?: (plan: FinanceWidget13Plan) => void
  /** What is already put aside. */
  saved: number
  /** What the goal costs. */
  target: number
  /** The current calendar day, as `YYYY-MM-DD`. */
  today: string
  /** Card heading; also names the card region. */
  title: ReactNode
}
