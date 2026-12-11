'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import type { CollectionViewInput } from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo } from 'react'
import { createMarketingFormat } from './marketing-format'
import { marketingParts } from './marketing-parts'
import { marketingView } from './marketing-view'
import type { MarketingPartsOptions } from './types'

export type MarketingProps<
  D extends CollectionViewInput = typeof marketingView,
> = Omit<
  CollectionViewProps<D, MarketingPartsOptions>,
  'definition' | 'parts'
> & {
  /** Overrides the default `marketingView` definition, typically produced with `extendCollectionView`. */
  definition?: D
  /** Overrides the default `marketingParts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionViewParts<NoInfer<D>, MarketingPartsOptions>
  /** ISO currency code of the amounts; `BRL` by default. */
  currency?: string
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on every keystroke. */
  search?: string
}

/** Campaign performance as a Tabela built on `CollectionView` with `marketingView` and `marketingParts` by default: spend against budget, conversions with their change, an in-cell trend line, the CPA, the ROAS against its target and the share of new buyers, with the search, Exportar, Nova campanha and the row menu. Controlled: it never fetches, filters, sorts, pages or sums; numbers arrive raw and are formatted with `locale` and `currency`. A row opens only when its record sets `openable`. A section, not a page. */
export function Marketing<
  const D extends CollectionViewInput = typeof marketingView,
>(props: MarketingProps<D>): ReactNode {
  const {
    currency = 'BRL',
    definition,
    locale = 'pt-BR',
    parts,
    records,
    search,
    ...rest
  } = props as unknown as MarketingProps<typeof marketingView>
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
    <CollectionView
      {...rest}
      definition={definition ?? marketingView}
      locale={locale}
      parts={mountedParts}
      records={rows}
    />
  )
}
