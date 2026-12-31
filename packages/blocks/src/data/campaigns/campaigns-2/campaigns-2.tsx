'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { campaigns2Definition } from './campaigns-2-definition'
import { createCampaignFormat } from '../shared/campaigns-format'
import { campaigns2Parts } from './campaigns-2-parts'
import type { CampaignPartsOptions } from '../shared/types'

export type Campaigns2Props<
  D extends CollectionDefinition = typeof campaigns2Definition,
> = Omit<CollectionProps<D, CampaignPartsOptions>, 'definition' | 'parts'> & {
  /** Overrides the default `campaigns2Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `campaigns2Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, CampaignPartsOptions>
  /** ISO currency code of the amounts; `BRL` by default. */
  currency?: string
}

/** The campaigns of a Meta ad account as a Table of three levels, on `Collection` with `campaigns2Definition` and `campaigns2Parts` by default: a campaign lists its ad sets in `children`, and an ad set its ads. Each level shows what Meta sets on it: the objective on the campaign; the platforms, the destination and the learning phase on the ad set; the budget on one of the two. The selection bar opens, duplicates, exports and pauses campaigns. Controlled: it never fetches, filters, sorts, pages or sums; numbers arrive raw and are formatted with `locale` and `currency`. A row opens only when its record sets `openable`. A section, not a page. */
export function Campaigns2<
  const D extends CollectionDefinition = typeof campaigns2Definition,
>(props: Campaigns2Props<D>): ReactNode {
  const {
    currency = 'BRL',
    definition,
    locale: localeProp,
    parts,
    records,
    ...rest
  } = props as unknown as Campaigns2Props<typeof campaigns2Definition>
  const locale = useLocaleTag(localeProp)
  const base = parts ?? campaigns2Parts
  const format = useMemo(
    () => createCampaignFormat(currency, locale),
    [currency, locale],
  )
  const mountedParts = useMemo(
    () => ({ ...base, options: { ...base.options, format } }),
    [base, format],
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
      definition={definition ?? campaigns2Definition}
      locale={locale}
      parts={mountedParts}
      records={rows}
    />
  )
}
