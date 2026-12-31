'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { orderByGroup } from '../../shared/collection/order-by-group'
import { createRevenueFormat } from '../shared/revenue-format'
import { revenue2Definition } from './revenue-2-definition'
import { revenue2Parts } from './revenue-2-parts'
import type {
  RevenueRegion,
  RevenueRegionsAccount,
  RevenueRegionsPartsOptions,
} from './types'

export type Revenue2Props<
  D extends CollectionDefinition = typeof revenue2Definition,
> = Omit<
  CollectionProps<D, RevenueRegionsPartsOptions>,
  'catalogs' | 'definition' | 'parts' | 'records'
> & {
  /** Overrides the definition of the block, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the parts map of the block, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, RevenueRegionsPartsOptions>
  /** The page to show, already filtered, sorted and paginated. A row opens (reports `open`) only when its record sets `openable`. */
  records: readonly RevenueRegionsAccount[]
  /** ISO currency code of the amounts; `BRL` by default. */
  currency?: string
  /** The groups, in display order. Records are drawn in this order, and a record whose `regionId` names no region gets no group row. */
  regions: readonly RevenueRegion[]
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on submit and when emptied. */
  search?: string
}

/** Regions: the revenue book as a Table grouped by region, each region row with the ARR total, the ARR-weighted NRR and the next renewal of its accounts on the page. Controlled: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. Export shows with `onAction`, and Expand all or Collapse all with `onAction` and `state`. */
export function Revenue2<
  const D extends CollectionDefinition = typeof revenue2Definition,
>(props: Revenue2Props<D>): ReactNode {
  const {
    currency = 'BRL',
    definition = revenue2Definition,
    locale: localeProp,
    onAction,
    parts = revenue2Parts,
    records,
    regions,
    search,
    state,
    ...rest
  } = props as unknown as Revenue2Props
  const locale = useLocaleTag(localeProp)
  const rows = useMemo(
    () =>
      orderByGroup(
        records,
        regions.map((region) => region.id),
        (record) => record.regionId,
      ).map((record) => ({ ...record, openable: record.openable === true })),
    [records, regions],
  )
  const catalogs = useMemo(
    () => ({ regions: regions.map(({ id, label }) => ({ id, label })) }),
    [regions],
  )
  const exportable = onAction !== undefined
  const collapsible = exportable && state !== undefined
  const mountedParts = useMemo(
    () => ({
      ...parts,
      options: {
        ...parts.options,
        collapsible,
        exportable,
        format: createRevenueFormat(currency, locale),
        regions,
        search,
      },
    }),
    [collapsible, currency, exportable, locale, parts, regions, search],
  )
  return (
    <Collection
      {...rest}
      catalogs={catalogs}
      definition={definition}
      locale={locale}
      onAction={onAction}
      parts={mountedParts}
      records={rows}
      state={state}
    />
  )
}
