import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'

/** A bill that asks for an action now. */
export interface FinanceWidget11Due {
  /** Amount of the bill. */
  amount: number
  /** Icon shown before the bill, in a frame with the primary color of the theme. */
  icon?: ReactNode
  /** Stable key of the bill, given back to `onPay`. */
  id: string
  /** Name of the bill. */
  name: string
  /** When it is due, written by the app, such as "Due on Dec 20". */
  note: ReactNode
  /** When true, the note is drawn as late. */
  overdue?: boolean
}

/** Texts of `FinanceWidget11`; every key has an English default. */
export interface FinanceWidget11Labels extends WidgetLoadLabels {
  /** Text in place of the amount when nothing is left; `{amount}` is by how much it was passed. */
  over: string
  /** Text of the button of the bill. */
  pay: string
  /** What the amount gives in a day, by plural form; `{amount}` is the day and `{count}` the days left. */
  perDay: Readonly<{ one: string; other: string }>
}

/** Props of `FinanceWidget11`. */
export interface FinanceWidget11Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link. */
  action?: ReactNode
  /** Days the amount has to last, today included. */
  daysLeft: number
  /** The one bill that asks for an action now. */
  due?: FinanceWidget11Due
  /** Intl formatting options for the amounts. Defaults to a currency with no cents. */
  format?: AmountFormatOptions
  /** What is free to spend, with the bills already set aside; negative when it was passed. */
  free: number
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget11Labels>
  /** Called with the `id` of the bill; without it the bill has no button. */
  onPay?: (id: string) => void
  /** Card heading; also names the card region. */
  title: ReactNode
}
