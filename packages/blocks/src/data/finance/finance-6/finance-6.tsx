'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { CollectionParts } from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import type { FinancePartsOptions } from '../shared/types'
import {
  type FinanceBlockProps,
  useFinanceCollectionProps,
} from '../shared/use-finance-collection-props'
import { finance6Definition } from './finance-6-definition'
import { finance6Parts } from './finance-6-parts'
import type {
  Finance6PartsOptions,
  InstallmentMonth,
  InstallmentPurchase,
} from './types'

export type Finance6Props<
  D extends CollectionDefinition = typeof finance6Definition,
> = Omit<FinanceBlockProps<D, InstallmentPurchase>, 'parts'> & {
  /** What the installments take in the next months, in order; without it the strip above the table is hidden. */
  months?: readonly InstallmentMonth[]
  /** Overrides the default `finance6Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, Finance6PartsOptions>
}

const noMonths: readonly InstallmentMonth[] = []

/** The purchases paid in installments: how many are left, what each takes in a month, what is still owed and when it ends, under a strip with the load of the next months that also tries a new purchase. Controlled like every finance block; amounts are integer cents. */
export function Finance6<
  const D extends CollectionDefinition = typeof finance6Definition,
>(props: Finance6Props<D>): ReactNode {
  const {
    currency = 'BRL',
    definition,
    months = noMonths,
    parts,
    ...rest
  } = props as unknown as Finance6Props
  const base = parts ?? finance6Parts
  const finance = useFinanceCollectionProps({
    ...rest,
    currency,
    definition: definition ?? finance6Definition,
    parts: base as unknown as CollectionParts<
      typeof finance6Definition,
      FinancePartsOptions
    >,
  })
  const { options } = finance.parts
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...options, currency, months } }),
    [base, currency, months, options],
  )
  return <Collection {...finance} parts={mountedParts} />
}
