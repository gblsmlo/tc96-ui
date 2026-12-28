'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { CollectionParts } from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { financeAccountTypes } from '../shared/finance-options'
import type { FinancePartsOptions } from '../shared/types'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import { accountBalanceRowOf, finance7Definition } from './finance-7-definition'
import { finance7Parts } from './finance-7-parts'
import type {
  AccountBalance,
  AccountBalanceTotals,
  Finance7PartsOptions,
} from './types'

export type Finance7Props<
  D extends CollectionDefinition = typeof finance7Definition,
> = Omit<
  FinanceBlockProps<D, AccountBalance>,
  'catalogs' | 'exporting' | 'parts'
> & {
  /** Overrides the default `finance7Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, Finance7PartsOptions>
  /** The total and the subtotal of each type, added up by the consumer over every account the filters keep. The block derives nothing from `records`, which is one page: without `totals` it draws no total and no subtotal. */
  totals?: AccountBalanceTotals
}

/** The accounts of a person or of a house grouped by type, each with the balance now and the one expected at the end of the month, under the total of them all. Controlled like every finance block: the page arrives in `records`, the sums in `totals`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance7<
  const D extends CollectionDefinition = typeof finance7Definition,
>(props: Finance7Props<D>): ReactNode {
  const {
    definition = finance7Definition,
    parts,
    records,
    totals,
    ...rest
  } = props as unknown as Finance7Props
  const base = parts ?? finance7Parts
  const rows = useMemo(() => records.map(accountBalanceRowOf), [records])
  const { accountTypes } = definition.texts
  const catalogs = useMemo(
    () => ({
      types: financeAccountTypes.map((id) => ({
        icon: id,
        id,
        label: accountTypes[id],
      })),
    }),
    [accountTypes],
  )
  const finance = useFinanceCollectionProps({
    ...rest,
    catalogs,
    definition,
    parts: base as unknown as CollectionParts<
      typeof finance7Definition,
      FinancePartsOptions
    >,
    records: rows,
  })
  const { options } = finance.parts
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...options, totals } }),
    [base, options, totals],
  )
  return <Collection {...finance} parts={mountedParts} />
}
