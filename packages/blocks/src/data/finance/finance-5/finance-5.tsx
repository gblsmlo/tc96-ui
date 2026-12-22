'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode } from 'react'
import type { FinanceClientBalance } from '../shared/types'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import { finance5Definition } from './finance-5-definition'
import { finance5Parts } from './finance-5-parts'

export type Finance5Props<
  D extends CollectionDefinition = typeof finance5Definition,
> = FinanceBlockProps<D, FinanceClientBalance>

/** Valores de clientes: the balance held for each client. Controlled like every finance block: the page arrives in `records`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance5<
  const D extends CollectionDefinition = typeof finance5Definition,
>(props: Finance5Props<D>): ReactNode {
  const { definition, parts, ...rest } = props as unknown as Finance5Props
  const finance = useFinanceCollectionProps({
    ...rest,
    definition: definition ?? finance5Definition,
    parts: parts ?? finance5Parts,
  })
  return <Collection {...finance} />
}
