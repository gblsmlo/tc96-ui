'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import {
  type CollectionDefinition,
  type CollectionState,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { useMemo, useState } from 'react'
import { orderByGroup } from '../../shared/collection/order-by-group'
import { financeAccountsFor, financeAccountTypeOf } from './finance-accounts'
import {
  createFinanceAmountFormatter,
  financeKindDirection,
} from './finance-options'
import type {
  FinanceAccount,
  FinanceCategory,
  FinanceEntry,
  FinancePartsOptions,
} from './types'

/** The props every finance block takes: the ones of `Collection`, with the records as they come from the consumer. */
export type FinanceBlockProps<D extends CollectionDefinition, TRecord> = Omit<
  CollectionProps<D, FinancePartsOptions>,
  'definition' | 'parts' | 'records'
> & {
  /** Overrides the definition of the block, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the parts map of the block, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, FinancePartsOptions>
  /** The page to show, already filtered, sorted and paginated. */
  records: readonly TRecord[]
  /** ISO currency code of the amounts; `BRL` by default. */
  currency?: string
  /** An export is running: Export is disabled. */
  exporting?: boolean
}

type FinanceCollectionInput<D extends CollectionDefinition> = Omit<
  CollectionProps<D, FinancePartsOptions>,
  'records'
> & {
  accounts?: readonly FinanceAccount[]
  categories?: readonly FinanceCategory[]
  currency?: string
  exportError?: boolean
  exporting?: boolean
  records: readonly object[]
  truncated?: boolean
}

type Row = Readonly<Record<string, unknown>>

const none: readonly never[] = []

/** Turns the props of a finance block into the ones `Collection` takes: the options of the cells, the account catalogs and the rows in the order of the grouping. It mirrors the state it reads, the selection for Pay and the grouping for the rows. */
export function useFinanceCollectionProps<D extends CollectionDefinition>({
  accounts = none,
  actionState,
  catalogs,
  categories = none,
  currency = 'BRL',
  definition,
  exportError = false,
  exporting = false,
  locale: localeProp,
  onStateChange,
  parts,
  records,
  truncated = false,
  ...rest
}: FinanceCollectionInput<D>): CollectionProps<D, FinancePartsOptions> {
  const locale = useLocaleTag(localeProp)
  const [shown, setShown] = useState<CollectionState>(() => ({
    ...initialCollectionState(definition as CollectionDefinition),
    ...(rest.defaultState as Partial<CollectionState> | undefined),
  }))
  const { groupBy, selectedIds } =
    (rest.state as CollectionState | undefined) ?? shown
  const busy = Boolean(rest.error || (rest.pending && records.length === 0))
  const formatAmount = useMemo(
    () => createFinanceAmountFormatter(currency, locale),
    [currency, locale],
  )
  const mountedParts = useMemo(
    () => ({
      ...parts,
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
      busy,
      categories,
      exportError,
      exporting,
      formatAmount,
      parts,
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
  const rows = useMemo(() => {
    const own = records as readonly Row[]
    const grouping =
      groupBy === null
        ? undefined
        : (definition as CollectionDefinition).groupings?.[groupBy]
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
    return orderByGroup(own, ids, (row) => {
      const value = row[field]
      return value == null ? null : String(value)
    })
  }, [definition, groupBy, mountedCatalogs, records])
  return {
    ...rest,
    actionState: (input: Parameters<NonNullable<typeof actionState>>[0]) =>
      exporting && input.action === 'exportSelected'
        ? { disabled: true }
        : actionState?.(input),
    catalogs: mountedCatalogs,
    definition,
    locale,
    onStateChange: (
      ...[next, change]: Parameters<NonNullable<typeof onStateChange>>
    ) => {
      setShown(next as CollectionState)
      onStateChange?.(next, change)
    },
    parts: mountedParts,
    records: rows,
  } as unknown as CollectionProps<D, FinancePartsOptions>
}
