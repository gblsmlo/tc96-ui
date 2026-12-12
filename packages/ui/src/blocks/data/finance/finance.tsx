'use client'

import { Collection } from '@tc96/ui/patterns/collection/composition/collection/collection'
import type {
  CollectionAction,
  CollectionDefinition,
} from '@tc96/ui/patterns/collection/core'
import {
  type CollectionParts,
  type CollectionProps,
  useCollectionStateMirror,
} from '@tc96/ui/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import {
  financeClientMoneyDefinition,
  financeClientMoneyParts,
} from './contexts/client-money'
import {
  financeEntriesDefinition,
  financeEntriesParts,
} from './contexts/entries'
import {
  financePaymentsDefinition,
  financePaymentsParts,
} from './contexts/payments'
import {
  financeReceivableRowOf,
  financeReceivablesDefinition,
  financeReceivablesParts,
} from './contexts/receivables'
import {
  financeStatementDefinition,
  financeStatementParts,
  financeStatementRowOf,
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
  clientMoney: financeClientMoneyDefinition,
  entries: financeEntriesDefinition,
  payments: financePaymentsDefinition,
  receivables: financeReceivablesDefinition,
  statement: financeStatementDefinition,
} as const satisfies Record<FinanceContext, CollectionDefinition>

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
  D extends CollectionDefinition = FinanceViews[K],
> = Omit<
  CollectionProps<D, FinancePartsOptions>,
  'definition' | 'parts' | 'records'
> & {
  /** What the block lists; each context mounts its own definition and parts, and a switch mounts the collection fresh. */
  context: K
  /** Overrides `financeViews[context]`, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides `financeParts[context]`, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, FinancePartsOptions>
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

type MountedProps = CollectionProps<
  typeof financeEntriesDefinition,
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

/** The collection of the finance domain: `context` picks `entries`, `receivables`, `statement`, `clientMoney` or `payments`, each a table built on `Collection` with its definition from `financeViews` and its parts from `financeParts`. Controlled: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`, Exportar as the `export` event, and opening a statement line reports its `entryId`. Amounts are integer cents. */
export function Finance(props: FinanceProps): ReactNode
/** `Finance` with a `definition` override, typically from `extendCollection`: `parts` and `catalogs` are typed against it. */
export function Finance<
  K extends FinanceContext,
  const D extends CollectionDefinition,
>(
  props: FinanceContextProps<K, D> & {
    /** Replaces `financeViews[context]`. */
    definition: D
  },
): ReactNode
/** Maps the context's records to rows, mirrors the state it reads (the selection for Pagar, the grouping for the row order) and mounts `Collection`. */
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
  } = props as FinanceContextProps<FinanceContext, CollectionDefinition>
  const view: CollectionDefinition = definition ?? financeViews[context]
  const { onStateChange: mirrorStateChange, state: shown } =
    useCollectionStateMirror({
      defaultState: rest.defaultState,
      definition: view,
      onStateChange,
      resetKey: context,
      state: rest.state,
    })
  const { selectedIds } = shown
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
  const rows = useMemo(
    () => rowsOf[context](records as readonly never[]),
    [context, records],
  )

  const mounted = {
    ...rest,
    catalogs: mountedCatalogs,
    definition: view,
    locale,
    onAction:
      onAction &&
      ((action: CollectionAction<CollectionDefinition>) => {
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
    onStateChange: mirrorStateChange,
    parts: mountedParts,
    records: rows,
  } as unknown as MountedProps
  return <Collection key={context} {...mounted} />
}
