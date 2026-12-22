'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode } from 'react'
import type {
  FinanceAccount,
  FinanceCategory,
  FinanceEntry,
} from '../shared/types'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import { finance1Definition } from './finance-1-definition'
import { finance1Parts } from './finance-1-parts'

export type Finance1Props<
  D extends CollectionDefinition = typeof finance1Definition,
> = FinanceBlockProps<D, FinanceEntry> & {
  /** The accounts of the account cells, the Conta filter and the Pagar choices; a `credit_card` account is not offered to pay a selection that holds an inflow. */
  accounts?: readonly FinanceAccount[]
  /** The categories the category cell offers, by direction. */
  categories?: readonly FinanceCategory[]
}

/** Lançamentos: the entries with the views Todos, A receber and A pagar, paid, assigned, exported or deleted from the selection bar. Controlled like every finance block: the page arrives in `records`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance1<
  const D extends CollectionDefinition = typeof finance1Definition,
>(props: Finance1Props<D>): ReactNode {
  const { definition, parts, ...rest } = props as unknown as Finance1Props
  const finance = useFinanceCollectionProps({
    ...rest,
    definition: definition ?? finance1Definition,
    parts: parts ?? finance1Parts,
  })
  return <Collection {...finance} />
}
