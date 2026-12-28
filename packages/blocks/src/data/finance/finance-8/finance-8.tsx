'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import { creditCardRowOf, finance8Definition } from './finance-8-definition'
import { finance8Parts } from './finance-8-parts'
import type { CreditCard } from './types'

export type Finance8Props<
  D extends CollectionDefinition = typeof finance8Definition,
> = Omit<FinanceBlockProps<D, CreditCard>, 'exporting'>

/** The credit cards of a person or of a house as a gallery or a table: each with the limit in use and the one left, the invoice to act on with its state, and the days it closes and is due. A card opens its invoice, and Pay invoice, Edit and Archive are in its menu. Controlled like every finance block: the page arrives in `records`, the holders in `catalogs`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance8<
  const D extends CollectionDefinition = typeof finance8Definition,
>(props: Finance8Props<D>): ReactNode {
  const { definition, parts, records, ...rest } =
    props as unknown as Finance8Props
  const rows = useMemo(() => records.map(creditCardRowOf), [records])
  const finance = useFinanceCollectionProps({
    ...rest,
    definition: definition ?? finance8Definition,
    parts: parts ?? finance8Parts,
    records: rows,
  })
  return <Collection {...finance} />
}
