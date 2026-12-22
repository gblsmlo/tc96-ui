'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode } from 'react'
import type { FinancePayment } from '../shared/types'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import { finance4Definition } from './finance-4-definition'
import { finance4Parts } from './finance-4-parts'

export type Finance4Props<
  D extends CollectionDefinition = typeof finance4Definition,
> = FinanceBlockProps<D, FinancePayment>

/** Histórico de pagamentos: the payments received, refunded, flagged or exported from the selection bar. Controlled like every finance block: the page arrives in `records`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance4<
  const D extends CollectionDefinition = typeof finance4Definition,
>(props: Finance4Props<D>): ReactNode {
  const { definition, parts, ...rest } = props as unknown as Finance4Props
  const finance = useFinanceCollectionProps({
    ...rest,
    definition: definition ?? finance4Definition,
    parts: parts ?? finance4Parts,
  })
  return <Collection {...finance} />
}
