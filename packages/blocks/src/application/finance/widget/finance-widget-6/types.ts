import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ComponentProps, ReactNode } from 'react'
import type { WidgetExpandProps } from '@tc96/patterns/widgets/shared/expandable-list'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

/** Whether a transaction adds to or takes from the balance. */
export type TransactionKind = 'credit' | 'debit'

/** A transaction listed in `FinanceWidget6`. */
export interface Transaction {
  /** Signed amount; positive is a credit and negative a debit. */
  amount: number
  /** Leading icon or logo. */
  icon?: ReactNode
  /** Stable key of the transaction. */
  id: string
  /** Credit or debit. Defaults to the sign of `amount`. */
  kind?: TransactionKind
  /** Secondary line, such as the date or the account. */
  meta?: ReactNode
  /** Transaction name. */
  name: ReactNode
  /** Status shown under the amount, such as a badge. */
  status?: ReactNode
}

/** Props of `TransactionList`. */
export interface TransactionListProps extends ComponentProps<'ul'> {}

/** Props of `TransactionListItem`. */
export interface TransactionListItemProps extends Omit<
  ComponentProps<'li'>,
  'title'
> {
  /** Signed amount; credits are shown with a plus sign. */
  amount: number
  /** Intl formatting options for the amount. */
  format?: AmountFormatOptions
  /** Leading icon or logo. */
  icon?: ReactNode
  /** Credit or debit. Defaults to the sign of `amount`. */
  kind?: TransactionKind
  /** Secondary line, such as the date or the account. */
  meta?: ReactNode
  /** Transaction name. */
  name: ReactNode
  /** Status shown under the amount, such as a badge. */
  status?: ReactNode
}

/** Texts of `FinanceWidget6`; every key has an English default. */
export interface FinanceWidget6Labels extends WidgetLoadLabels {
  /** Text shown when there are no transactions. */
  empty: ReactNode
  /** Accessible name of the list. Defaults to the title when it is a string. */
  list?: string
}

/** Props of `FinanceWidget6`. */
export interface FinanceWidget6Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /** Collapse settings of the list. */
  expand?: WidgetExpandProps
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Transactions in display order. */
  transactions: readonly Transaction[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<FinanceWidget6Labels>
}
