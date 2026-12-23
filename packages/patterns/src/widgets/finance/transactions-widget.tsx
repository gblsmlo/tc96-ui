'use client'

import { Button } from '@tc96/primitives/button'
import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { ScrollAreaPrimitive, ScrollBar } from '@tc96/primitives/scroll-area'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId, useState } from 'react'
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
   * Label of the button that collapses the list; no button when empty.
   * Defaults to `View less`.
   */
  collapseLabel?: ReactNode
  /** Initial state when the list is uncontrolled. Defaults to `false`. */
  defaultExpanded?: boolean
  /**
   * Text shown when there are no transactions. Defaults to `No transactions`.
   */
  emptyLabel?: ReactNode
  /**
   * Label of the expand button; receives the number of hidden rows. Defaults
   * to `Ver todas (+N)`.
   */
  expandLabel?: (hidden: number) => ReactNode
  /** Controls the expanded state. */
  expanded?: boolean
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /** Accessible name of the list. Defaults to the title when it is a string. */
  listLabel?: string
  /** Height in pixels of the scrollable area when expanded. Defaults to 420. */
  maxHeight?: number
  /** Called with the next state when the user expands or collapses. */
  onExpandedChange?: (expanded: boolean) => void
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Transactions in display order. */
  transactions: readonly Transaction[]
  /** Rows shown while collapsed. Defaults to 5. */
  visibleCount?: number
}

function defaultExpandLabel(hidden: number): ReactNode {
  return `View all (+${hidden})`
}

/** Card with a list of transactions that collapses past a number of rows. */
export function TransactionsWidget({
  action,
  className,
  collapseLabel = 'View less',
  defaultExpanded = false,
  emptyLabel = 'No transactions',
  expandLabel = defaultExpandLabel,
  expanded: controlledExpanded,
  format,
  listLabel,
  maxHeight = 420,
  onExpandedChange,
  title,
  transactions,
  visibleCount = 5,
  ...props
}: Readonly<TransactionsWidgetProps>): ReactElement {
  const titleId = useId()
  const [uncontrolledExpanded, setUncontrolledExpanded] =
    useState(defaultExpanded)
  const expanded = controlledExpanded ?? uncontrolledExpanded
  const hidden = Math.max(0, transactions.length - visibleCount)
  const collapsed = hidden > 0 && !expanded
  const shown = collapsed ? transactions.slice(0, visibleCount) : transactions

  function setExpanded(next: boolean) {
    if (controlledExpanded === undefined) setUncontrolledExpanded(next)
    onExpandedChange?.(next)
  }

  const list = (
    <TransactionList
      aria-label={listLabel ?? (typeof title === 'string' ? title : undefined)}
    >
      {shown.map(({ id, ...transaction }) => (
        <TransactionListItem
          key={id}
          {...transaction}
          {...(format ? { format } : {})}
        />
      ))}
    </TransactionList>
  )

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-expanded={hidden > 0 ? String(expanded) : undefined}
      data-widget="transactions"
      {...props}
    >
      <WidgetHeader action={action} title={title} titleId={titleId} />
      <CardPanel>
        {transactions.length === 0 ? (
          <p
            className="py-6 text-center text-muted-foreground text-sm"
            data-slot="transactions-empty"
          >
            {emptyLabel}
          </p>
        ) : collapsed ? (
          <div className="relative" data-slot="transactions-collapsed">
            {list}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-linear-to-t from-card from-35% to-transparent">
              <Button
                className="pointer-events-auto"
                onClick={() => setExpanded(true)}
                size="sm"
                type="button"
                variant="outline"
              >
                {expandLabel(hidden)}
              </Button>
            </div>
          </div>
        ) : hidden > 0 ? (
          <div className="grid gap-3">
            <ScrollAreaPrimitive.Root
              className="relative"
              data-slot="transactions-scroll"
            >
              <ScrollAreaPrimitive.Viewport
                className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
                data-slot="scroll-area-viewport"
                style={{ maxHeight }}
              >
                <ScrollAreaPrimitive.Content
                  className="pe-3"
                  data-slot="scroll-area-content"
                  style={{ minWidth: 0 }}
                >
                  {list}
                </ScrollAreaPrimitive.Content>
              </ScrollAreaPrimitive.Viewport>
              <ScrollBar orientation="vertical" />
            </ScrollAreaPrimitive.Root>
            {collapseLabel ? (
              <Button
                className="justify-self-center"
                onClick={() => setExpanded(false)}
                size="sm"
                type="button"
                variant="ghost"
              >
                {collapseLabel}
              </Button>
            ) : null}
          </div>
        ) : (
          list
        )}
      </CardPanel>
    </WidgetShell>
  )
}
