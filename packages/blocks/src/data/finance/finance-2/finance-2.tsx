'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import type { FinanceReceivable } from '../shared/types'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import {
  finance2Definition,
  financeReceivableRowOf,
} from './finance-2-definition'
import { finance2Parts } from './finance-2-parts'

export type Finance2Props<
  D extends CollectionDefinition = typeof finance2Definition,
> = FinanceBlockProps<D, FinanceReceivable> & {
  /** The receivables were cut at the server limit: shows the notice. */
  truncated?: boolean
}

/** Cobrança: the installments to collect, with the service, the installment as `1 de 3` and the charge of each one. Controlled like every finance block: the page arrives in `records`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance2<
  const D extends CollectionDefinition = typeof finance2Definition,
>(props: Finance2Props<D>): ReactNode {
  const { definition, parts, records, ...rest } =
    props as unknown as Finance2Props
  const rows = useMemo(() => records.map(financeReceivableRowOf), [records])
  const finance = useFinanceCollectionProps({
    ...rest,
    definition: definition ?? finance2Definition,
    parts: parts ?? finance2Parts,
    records: rows,
  })
  return <Collection {...finance} />
}
