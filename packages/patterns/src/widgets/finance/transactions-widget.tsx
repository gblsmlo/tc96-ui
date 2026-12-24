import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import {
  ExpandableList,
  type WidgetExpandProps,
} from '../shared/expandable-list'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetShell } from '../shared/widget-shell'

/** Whether a transaction adds to or takes from the balance. */
export type TransactionKind = 'credit' | 'debit'

/** A transaction listed in `TransactionsWidget`. */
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

/** Divided list that holds `TransactionListItem` rows. */
export function TransactionList({
  className,
  ...props
}: Readonly<TransactionListProps>): ReactElement {
  return (
    <ul
      className={cn('divide-y divide-border/40', className)}
      data-slot="transaction-list"
      {...props}
    />
  )
}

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

/**
 * Returns `credit` for a zero or positive amount and `debit` for a negative
 * one.
 */
export function transactionKind(amount: number): TransactionKind {
  return amount >= 0 ? 'credit' : 'debit'
}

/** Row with the name, amount and status of one transaction. */
export function TransactionListItem({
  amount,
  className,
  format,
  icon,
  kind = transactionKind(amount),
  meta,
  name,
  status,
  ...props
}: Readonly<TransactionListItemProps>): ReactElement {
  const credit = kind === 'credit'

  return (
    <li
      className={cn(
        'flex min-w-0 items-center gap-3 py-3 first:pt-0 last:pb-0',
        className,
      )}
      data-kind={kind}
      data-slot="transaction-list-item"
      {...props}
    >
      {icon}
      <div className="grid min-w-0 flex-1 gap-0.5">
        <span className="truncate font-medium text-sm">{name}</span>
        {meta ? (
          <span className="truncate text-muted-foreground text-xs">{meta}</span>
        ) : null}
      </div>
      <div className="grid shrink-0 justify-items-end gap-1">
        <span
          className={cn(
            'font-semibold text-sm tabular-nums',
            credit && 'text-success-foreground',
          )}
          data-slot="transaction-amount"
        >
          {formatAmount(credit ? Math.abs(amount) : amount, {
            ...(credit ? { signDisplay: 'always' } : {}),
            ...format,
          })}
        </span>
        {status}
      </div>
    </li>
  )
}

/** Props of `TransactionsWidget`. */
export interface TransactionsWidgetProps extends Omit<
  ComponentProps<'div'>,
  'children' | 'title'
> {
  /** Control shown at the end of the header, such as a link or a menu. */
  action?: ReactNode
  /**
   * Text shown when there are no transactions. Defaults to `No transactions`.
   */
  emptyLabel?: ReactNode
  /** Collapse settings of the list. */
  expand?: WidgetExpandProps
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /** Accessible name of the list. Defaults to the title when it is a string. */
  listLabel?: string
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Transactions in display order. */
  transactions: readonly Transaction[]
}

/** Card with a list of transactions that collapses past a number of rows. */
export function TransactionsWidget({
  action,
  className,
  emptyLabel = 'No transactions',
  expand,
  format,
  listLabel,
  title,
  transactions,
  ...props
}: Readonly<TransactionsWidgetProps>): ReactElement {
  const titleId = useId()

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="transactions"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel>
        {transactions.length ? (
          <ExpandableList items={transactions} {...expand}>
            {(shown) => (
              <TransactionList
                aria-label={
                  listLabel ?? (typeof title === 'string' ? title : undefined)
                }
              >
                {shown.map(({ id, ...transaction }) => (
                  <TransactionListItem
                    key={id}
                    {...transaction}
                    {...(format ? { format } : {})}
                  />
                ))}
              </TransactionList>
            )}
          </ExpandableList>
        ) : (
          <p
            className="py-6 text-center text-muted-foreground text-sm"
            data-slot="transactions-empty"
          >
            {emptyLabel}
          </p>
        )}
      </CardPanel>
    </WidgetShell>
  )
}
