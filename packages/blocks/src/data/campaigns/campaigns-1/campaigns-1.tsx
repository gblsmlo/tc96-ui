'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { campaigns1Definition } from './campaigns-1-definition'
import { createCampaignFormat } from './campaigns-format'
import { campaigns1Parts } from './campaigns-1-parts'
import type { CampaignPartsOptions } from './types'

export type Campaigns1Props<
  D extends CollectionDefinition = typeof campaigns1Definition,
> = Omit<CollectionProps<D, CampaignPartsOptions>, 'definition' | 'parts'> & {
  /** Overrides the default `campaigns1Definition` definition, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the default `campaigns1Parts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, CampaignPartsOptions>
  /** ISO currency code of the amounts; `BRL` by default. */
  currency?: string
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on submit and when emptied. */
  search?: string
}

/** Campaign performance as a Table built on `Collection` with `campaigns1Definition` and `campaigns1Parts` by default: spend against budget, conversions with their change, an in-cell trend line, the CPA, the ROAS against its target and the share of new buyers, with the search, Export, New campaign and the row menu. Controlled: it never fetches, filters, sorts, pages or sums; numbers arrive raw and are formatted with `locale` and `currency`. A row opens only when its record sets `openable`. A section, not a page. */
export function Campaigns1<
  const D extends CollectionDefinition = typeof campaigns1Definition,
>(props: Campaigns1Props<D>): ReactNode {
  const {
    currency = 'BRL',
    definition,
    locale = 'en-US',
    parts,
    records,
    search,
    ...rest
  } = props as unknown as Campaigns1Props<typeof campaigns1Definition>
  const base = parts ?? campaigns1Parts
  const format = useMemo(
    () => createCampaignFormat(currency, locale),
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
      definition={definition ?? campaigns1Definition}
      locale={locale}
      parts={mountedParts}
      records={rows}
    />
  )
}
