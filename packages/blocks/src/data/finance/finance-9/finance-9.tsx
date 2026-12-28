'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { CollectionParts } from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import type { FinanceCategory, FinancePartsOptions } from '../shared/types'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import { finance9Definition } from './finance-9-definition'
import { finance9Parts } from './finance-9-parts'
import type { CardInvoice, CardPurchase, Finance9PartsOptions } from './types'

export type Finance9Props<
  D extends CollectionDefinition = typeof finance9Definition,
> = Omit<FinanceBlockProps<D, CardPurchase>, 'parts'> & {
  /** The categories the category cell and the Category filter offer; the ones of income are left out of the cell. */
  categories?: readonly FinanceCategory[]
  /** Id of the invoice whose purchases are in `records`. The block keeps no choice: choosing another reports the `invoice` event with its id, and the consumer answers with this prop and the records of that invoice. */
  invoiceId?: string | null
  /** The invoices of the card, in the order of the strip above the table; without them the strip is hidden. */
  invoices?: readonly CardInvoice[]
  /** Overrides the default `finance9Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, Finance9PartsOptions>
}

const noCategories: readonly FinanceCategory[] = []
const noInvoices: readonly CardInvoice[] = []

/** The purchases of one invoice of a credit card, under a strip with the invoices of the card by month, each with its total and its state, and the total, the state, the due day and the payment of the chosen one. The category and whose a purchase is change in the row, a purchase is disputed from its menu, and Export is in the toolbar. Controlled like every finance block: the page arrives in `records`, the chosen invoice in `invoiceId`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance9<
  const D extends CollectionDefinition = typeof finance9Definition,
>(props: Finance9Props<D>): ReactNode {
  const {
    catalogs,
    categories = noCategories,
    definition,
    invoiceId = null,
    invoices = noInvoices,
    parts,
    ...rest
  } = props as unknown as Finance9Props
  const base = parts ?? finance9Parts
  const mountedCatalogs = useMemo(
    () => ({
      ...catalogs,
      categories: categories.map(({ id, label }) => ({ id, label })),
    }),
    [catalogs, categories],
  )
  const finance = useFinanceCollectionProps({
    ...rest,
    catalogs: mountedCatalogs,
    categories,
    definition: definition ?? finance9Definition,
    parts: base as unknown as CollectionParts<
      typeof finance9Definition,
      FinancePartsOptions
    >,
  })
  const { options } = finance.parts
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...options, invoiceId, invoices } }),
    [base, invoiceId, invoices, options],
  )
  return <Collection {...finance} parts={mountedParts} />
}
