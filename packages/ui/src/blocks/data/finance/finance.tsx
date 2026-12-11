'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import {
  type CollectionViewAction,
  type CollectionViewInput,
  type CollectionViewState,
  initialCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo, useState } from 'react'
import {
  financeClientMoneyParts,
  financeClientMoneyView,
} from './contexts/client-money'
import { financeEntriesParts, financeEntriesView } from './contexts/entries'
import { financePaymentsParts, financePaymentsView } from './contexts/payments'
import {
  financeReceivableRowOf,
  financeReceivablesParts,
  financeReceivablesView,
} from './contexts/receivables'
import {
  financeStatementParts,
  financeStatementRowOf,
  financeStatementView,
} from './contexts/statement'
import { financeAccountsFor, financeAccountTypeOf } from './finance-accounts'
import {
  createFinanceAmountFormatter,
  financeKindDirection,
} from './finance-options'
import type {
  FinanceAccount,
  FinanceCategory,
  FinanceClientBalance,
  FinanceContext,
  FinanceEntry,
  FinancePartsOptions,
  FinancePayment,
  FinanceReceivable,
  FinanceStatementLine,
} from './types'

/** One definition per context: `Finance` mounts `financeViews[context]` unless `definition` overrides it. */
export const financeViews = {
  clientMoney: financeClientMoneyView,
  entries: financeEntriesView,
  payments: financePaymentsView,
  receivables: financeReceivablesView,
  statement: financeStatementView,
} as const satisfies Record<FinanceContext, CollectionViewInput>

/** The parts map of each context in `financeViews`. */
export const financeParts = {
  clientMoney: financeClientMoneyParts,
  entries: financeEntriesParts,
  payments: financePaymentsParts,
  receivables: financeReceivablesParts,
  statement: financeStatementParts,
} as const

type FinanceViews = typeof financeViews

interface FinanceRecords {
  clientMoney: FinanceClientBalance
  entries: FinanceEntry
  payments: FinancePayment
  receivables: FinanceReceivable
  statement: FinanceStatementLine
}

export type FinanceContextProps<
  K extends FinanceContext,
  D extends CollectionViewInput = FinanceViews[K],
> = Omit<
  CollectionViewProps<D, FinancePartsOptions>,
  'definition' | 'parts' | 'records'
> & {
  /** What the block lists; each context mounts its own definition and parts, and a switch mounts the collection fresh. */
  context: K
  /** Overrides `financeViews[context]`, typically produced with `extendCollectionView`. */
  definition?: D
  /** Overrides `financeParts[context]`, typically produced with `defineCollectionParts`. */
  parts?: CollectionViewParts<NoInfer<D>, FinancePartsOptions>
  /** The page to show, already filtered, sorted and paginated; `receivables` and `statement` add the booleans their actions and open button read. */
  records: readonly FinanceRecords[K][]
  /** The accounts of the account cells, the Conta filter and the Pagar choices; a `credit_card` account is not offered to pay a selection that holds an inflow. */
  accounts?: readonly FinanceAccount[]
  /** The categories the category cell offers, by direction. */
  categories?: readonly FinanceCategory[]
  /** ISO currency code of the amounts; `BRL` by default. */
  currency?: string
  /** The last export failed: the statement shows the error notice with a retry. */
  exportError?: boolean
  /** An export is running: Exportar is disabled. */
  exporting?: boolean
  /** The receivables were cut at the server limit: shows the notice. */
  truncated?: boolean
}

export type FinanceProps = {
  [K in FinanceContext]: FinanceContextProps<K>
}[FinanceContext]

type MountedProps = CollectionViewProps<
  typeof financeEntriesView,
  FinancePartsOptions
>

const none: readonly never[] = []

const rowsOf: Record<
  FinanceContext,
  (records: readonly never[]) => readonly unknown[]
> = {
  clientMoney: (records) => records,
  entries: (records) => records,
  payments: (records) => records,
  receivables: (records) =>
    (records as readonly FinanceReceivable[]).map(financeReceivableRowOf),
  statement: (records) =>
    (records as readonly FinanceStatementLine[]).map(financeStatementRowOf),
}

/** The collection of the finance domain: `context` picks `entries`, `receivables`, `statement`, `clientMoney` or `payments`, each a table built on `CollectionView` with its definition from `financeViews` and its parts from `financeParts`. Controlled: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`, Exportar as the `export` event, and opening a statement line reports its `entryId`. Amounts are integer cents. */
export function Finance(props: FinanceProps): ReactNode
/** `Finance` with a `definition` override, typically from `extendCollectionView`: `parts` and `catalogs` are typed against it. */
export function Finance<
  K extends FinanceContext,
  const D extends CollectionViewInput,
>(
  props: FinanceContextProps<K, D> & {
    /** Replaces `financeViews[context]`. */
    definition: D
  },
): ReactNode
/** Maps the context's records to rows, mirrors the state it reads (the selection for Pagar, the grouping for the row order) and mounts `CollectionView`. */
export function Finance(props: object): ReactNode {
  const {
    accounts = none,
    catalogs,
    categories = none,
    context,
    currency = 'BRL',
    definition,
    exportError = false,
    exporting = false,
    locale = 'pt-BR',
    onAction,
    onStateChange,
    parts,
    records,
    truncated = false,
    ...rest
  } = props as FinanceContextProps<FinanceContext, CollectionViewInput>
  const view: CollectionViewInput = definition ?? financeViews[context]
  const initialState = (): CollectionViewState => ({
    ...initialCollectionViewState(view),
    ...rest.defaultState,
  })
  const [shown, setShown] = useState(() => ({
    context,
    state: initialState(),
  }))
  const { groupBy, selectedIds } =
    rest.state ?? (shown.context === context ? shown.state : initialState())
  const busy = Boolean(rest.error || (rest.pending && records.length === 0))
  const base = parts ?? financeParts[context]
  const formatAmount = useMemo(
    () => createFinanceAmountFormatter(currency, locale),
    [currency, locale],
  )
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: {
        accounts,
        categories,
        exportError: exportError && !busy,
        exporting,
        formatAmount,
        truncated: truncated && !busy,
      },
    }),
    [
      accounts,
      base,
      busy,
      categories,
      exportError,
      exporting,
      formatAmount,
      truncated,
    ],
  )
  const mountedCatalogs = useMemo(() => {
    const optionsOf = (list: readonly FinanceAccount[]) =>
      list.map(({ id, label, type }) => ({
        icon: financeAccountTypeOf(type),
        id,
        label,
      }))
    const settled = (records as readonly FinanceEntry[]).filter(
      (entry) => entry.canSettle && selectedIds.includes(entry.id),
    )
    return {
      ...catalogs,
      accounts: optionsOf(accounts),
      settleAccounts: optionsOf(
        financeAccountsFor(
          accounts,
          settled.map((entry) => financeKindDirection[entry.kind]),
        ),
      ),
    }
  }, [accounts, catalogs, records, selectedIds])
  // The table groups only consecutive rows: they come in the grouping's option order, as the list and the kanban draw them.
  const rows = useMemo(() => {
    const own = rowsOf[context](
      records as readonly never[],
    ) as readonly Readonly<Record<string, unknown>>[]
    const grouping = groupBy === null ? undefined : view.groupings?.[groupBy]
    if (grouping === undefined) return own
    const { field, options } = grouping
    const ids = Array.isArray(options)
      ? options
      : typeof options === 'string'
        ? (
            (
              mountedCatalogs as Readonly<
                Record<string, readonly { id: string }[]>
              >
            )[options] ?? none
          ).map(({ id }) => id)
        : []
    const rank = new Map(ids.map((id, index) => [id, index]))
    const rankOf = (row: Readonly<Record<string, unknown>>) => {
      const value = row[field]
      return value == null
        ? rank.size + 1
        : (rank.get(String(value)) ?? rank.size)
    }
    return [...own].sort((a, b) => rankOf(a) - rankOf(b))
  }, [context, groupBy, mountedCatalogs, records, view])

  const mounted = {
    ...rest,
    catalogs: mountedCatalogs,
    definition: view,
    locale,
    onAction:
      onAction &&
      ((action: CollectionViewAction<CollectionViewInput>) => {
        const line =
          context === 'statement' && action.type === 'open'
            ? (records as readonly FinanceStatementLine[]).find(
                (item) => item.id === action.id,
              )
            : undefined
        onAction(
          line?.entryId
            ? ({ ...action, id: line.entryId } as typeof action)
            : action,
        )
      }),
    onStateChange: (
      ...[next, change]: Parameters<NonNullable<typeof onStateChange>>
    ) => {
      setShown({ context, state: next })
      onStateChange?.(next, change)
    },
    parts: mountedParts,
    records: rows,
  } as unknown as MountedProps
  return <CollectionView key={context} {...mounted} />
}
