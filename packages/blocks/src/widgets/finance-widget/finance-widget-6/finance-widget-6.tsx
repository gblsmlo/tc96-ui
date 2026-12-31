import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { ExpandableList } from '../../shared/expandable-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { FinanceWidget6Skeleton } from './finance-widget-6-skeleton'
import { defaultFinanceWidget6Labels } from './labels'
import type {
  FinanceWidget6Props,
  TransactionKind,
  TransactionListItemProps,
  TransactionListProps,
} from './types'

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

/**
 * Returns `credit` for a zero or positive amount and `debit` for a negative
 * one.
 */
function transactionKind(amount: number): TransactionKind {
  return amount >= 0 ? 'credit' : 'debit'
}

/** Row with the name, amount and status of one transaction. */
export function TransactionListItem({
  amount,
  className,
  format: formatProp,
  icon,
  kind = transactionKind(amount),
  meta,
  name,
  status,
  ...props
}: Readonly<TransactionListItemProps>): ReactElement {
  const format = useLocaleFormat(formatProp)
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

/** Card with a list of transactions that collapses past a number of rows. */
export function FinanceWidget6({
  action,
  className,
  error,
  expand,
  format: formatProp,
  labels: labelsProp,
  onRetry,
  pending,
  title,
  transactions,
  ...props
}: Readonly<FinanceWidget6Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultFinanceWidget6Labels, ...labelsProp }

  return (
    <Widget
      action={action}
      empty={transactions.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget6Skeleton />}
      title={title}
      className={className}
      data-widget="transactions"
      {...props}
    >
      <ExpandableList items={transactions} {...expand}>
        {(shown) => (
          <TransactionList
            aria-label={
              labels.list ?? (typeof title === 'string' ? title : undefined)
            }
          >
            {shown.map(({ id, ...transaction }) => (
              <TransactionListItem key={id} {...transaction} format={format} />
            ))}
          </TransactionList>
        )}
      </ExpandableList>
    </Widget>
  )
}
