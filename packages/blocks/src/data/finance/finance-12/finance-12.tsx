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
import {
  finance12Definition,
  investmentHoldingRowOf,
} from './finance-12-definition'
import { finance12Parts } from './finance-12-parts'
import type {
  Finance12PartsOptions,
  InvestmentClass,
  InvestmentHolding,
} from './types'

export type Finance12Props<
  D extends CollectionDefinition = typeof finance12Definition,
> = Omit<FinanceBlockProps<D, InvestmentHolding>, 'catalogs' | 'parts'> & {
  /** The classes of the portfolio, in display order: the groups of the table. Each brings the value and the share the consumer added up over every holding of the class; the block derives nothing from `records`, which is one page. */
  classes: readonly InvestmentClass[]
  /** Overrides the default `finance12Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, Finance12PartsOptions>
}

/** The assets of a portfolio grouped by class: how much of each is held, what it cost on average, what it is worth now, the gain or the loss and its share of the portfolio, each class with its value. Controlled like every finance block: the page arrives in `records`, the subtotals in `classes`, every gesture reaches `onStateChange` or `onAction`, and amounts are integer cents. */
export function Finance12<
  const D extends CollectionDefinition = typeof finance12Definition,
>(props: Finance12Props<D>): ReactNode {
  const { classes, definition, parts, records, ...rest } =
    props as unknown as Finance12Props
  const base = parts ?? finance12Parts
  const rows = useMemo(() => records.map(investmentHoldingRowOf), [records])
  const catalogs = useMemo(
    () => ({ classes: classes.map(({ id, label }) => ({ id, label })) }),
    [classes],
  )
  const finance = useFinanceCollectionProps({
    ...rest,
    catalogs,
    definition: definition ?? finance12Definition,
    parts: base as unknown as CollectionParts<
      typeof finance12Definition,
      FinancePartsOptions
    >,
    records: rows,
  })
  const { options } = finance.parts
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...options, classes } }),
    [base, classes, options],
  )
  return <Collection {...finance} parts={mountedParts} />
}
