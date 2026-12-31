'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { campaigns3Definition } from './campaigns-3-definition'
import { createCampaignFormat } from '../shared/campaigns-format'
import { campaigns3Parts } from './campaigns-3-parts'
import type { CampaignPartsOptions } from '../shared/types'

export type Campaigns3Props<
  D extends CollectionDefinition = typeof campaigns3Definition,
> = Omit<CollectionProps<D, CampaignPartsOptions>, 'definition' | 'parts'> & {
  /** Overrides the default `campaigns3Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `campaigns3Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, CampaignPartsOptions>
  /** ISO currency code of the amounts; `BRL` by default. */
  currency?: string
}

/** The campaigns of the business as a Table and a Kanban by status, built on `Collection` with `campaigns3Definition` and `campaigns3Parts` by default: the platform, the objective, the status, the period, the budget, and the leads and signed contracts each campaign brought, with the saved views, New campaign and the selection bar, which opens, exports, pauses and archives the selected campaigns. Controlled: it never fetches, filters, sorts, pages or sums; amounts arrive in cents and are formatted with `locale` and `currency`. A row opens only when its record sets `openable`. A section, not a page. */
export function Campaigns3<
  const D extends CollectionDefinition = typeof campaigns3Definition,
>(props: Campaigns3Props<D>): ReactNode {
  const {
    currency = 'BRL',
    definition,
    locale: localeProp,
    parts,
    records,
    ...rest
  } = props as unknown as Campaigns3Props<typeof campaigns3Definition>
  const locale = useLocaleTag(localeProp)
  const base = parts ?? campaigns3Parts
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
      definition={definition ?? campaigns3Definition}
      locale={locale}
      parts={mountedParts}
      records={rows}
    />
  )
}
