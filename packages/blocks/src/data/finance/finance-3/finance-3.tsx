'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import type {
  FinanceAccount,
  FinanceCategory,
  FinanceStatementLine,
} from '../shared/types'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import {
  finance3Definition,
  financeStatementRowOf,
} from './finance-3-definition'
import { finance3Parts } from './finance-3-parts'

export type Finance3Props<
  D extends CollectionDefinition = typeof finance3Definition,
> = FinanceBlockProps<D, FinanceStatementLine> & {
  /** The accounts of the Conta filter. */
  accounts?: readonly FinanceAccount[]
  /** The categories the category cell offers, by direction. */
  categories?: readonly FinanceCategory[]
  /** The last export failed: shows the error notice with a retry. */
  exportError?: boolean
}

/** Extrato bancário: the lines of an account by day, with the category editable on a line whose record allows `canEdit`; a line opens only with an `entryId`, and `open` reports that `entryId`. Controlled like every finance block: the page arrives in `records`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance3<
  const D extends CollectionDefinition = typeof finance3Definition,
>(props: Finance3Props<D>): ReactNode {
  const { definition, onAction, parts, records, ...rest } =
    props as unknown as Finance3Props
  const rows = useMemo(() => records.map(financeStatementRowOf), [records])
  const report: typeof onAction =
    onAction &&
    ((action) => {
      if (action.type === 'open') {
        const line = records.find(({ id }) => id === action.id)
        if (line?.entryId) return onAction({ ...action, id: line.entryId })
      }
      onAction(action)
    })
  const finance = useFinanceCollectionProps({
    ...rest,
    definition: definition ?? finance3Definition,
    onAction: report,
    parts: parts ?? finance3Parts,
    records: rows,
  })
  return <Collection {...finance} />
}
