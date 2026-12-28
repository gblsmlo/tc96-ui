'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import { finance13Definition, purchaseWishRowOf } from './finance-13-definition'
import { finance13Parts } from './finance-13-parts'
import type { PurchaseWish } from './types'

export type Finance13Props<
  D extends CollectionDefinition = typeof finance13Definition,
> = Omit<FinanceBlockProps<D, PurchaseWish>, 'exporting'>

/** The wishlist of a person or a house: what they want to buy, as a board by stage of the decision or as a table, each wish with its price, who wants it, the votes of the house, the day the free money pays for it and how long it has waited. Moving a card reports `move`; a vote, a stage and a priority report `edit`; Mark as bought, Turn into a goal and Drop report `run`. The people arrive in `catalogs.people`. Controlled like every finance block: it works out no date and no count, and amounts are integer cents. */
export function Finance13<
  const D extends CollectionDefinition = typeof finance13Definition,
>(props: Finance13Props<D>): ReactNode {
  const { definition, parts, records, ...rest } =
    props as unknown as Finance13Props
  const rows = useMemo(() => records.map(purchaseWishRowOf), [records])
  const finance = useFinanceCollectionProps({
    ...rest,
    definition: definition ?? finance13Definition,
    parts: parts ?? finance13Parts,
    records: rows,
  })
  return <Collection {...finance} />
}
