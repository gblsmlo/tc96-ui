'use client'

import { Collection } from '@tc96/ui/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/ui/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/ui/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { marketingDefinition } from './marketing-definition'
import { createMarketingFormat } from './marketing-format'
import { marketingParts } from './marketing-parts'
import type { MarketingPartsOptions } from './types'

export type MarketingProps<
  D extends CollectionDefinition = typeof marketingDefinition,
> = Omit<CollectionProps<D, MarketingPartsOptions>, 'definition' | 'parts'> & {
  /** Overrides the default `marketingDefinition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `marketingParts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, MarketingPartsOptions>
  /** ISO currency code of the amounts; `BRL` by default. */
  currency?: string
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on every keystroke. */
  search?: string
}

/** Campaign performance as a Tabela built on `Collection` with `marketingDefinition` and `marketingParts` by default: spend against budget, conversions with their change, an in-cell trend line, the CPA, the ROAS against its target and the share of new buyers, with the search, Exportar, Nova campanha and the row menu. Controlled: it never fetches, filters, sorts, pages or sums; numbers arrive raw and are formatted with `locale` and `currency`. A row opens only when its record sets `openable`. A section, not a page. */
export function Marketing<
  const D extends CollectionDefinition = typeof marketingDefinition,
>(props: MarketingProps<D>): ReactNode {
  const {
    currency = 'BRL',
    definition,
    locale = 'pt-BR',
    parts,
    records,
    search,
    ...rest
  } = props as unknown as MarketingProps<typeof marketingDefinition>
  const base = parts ?? marketingParts
  const format = useMemo(
    () => createMarketingFormat(currency, locale),
    [currency, locale],
  )
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...base.options, format, search } }),
    [base, format, search],
  )
  const rows = useMemo(
    () =>
      records.map((record) => ({
        ...record,
        openable: record.openable === true,
      })),
    [records],
  )
  return (
    <Collection
      {...rest}
      definition={definition ?? marketingDefinition}
      locale={locale}
      parts={mountedParts}
      records={rows}
    />
  )
}
