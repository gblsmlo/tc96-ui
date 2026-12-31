'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { type ReactNode, useMemo } from 'react'
import { createRevenueFormat } from '../shared/revenue-format'
import { revenue1Definition } from './revenue-1-definition'
import { revenueRenewalsStages } from './revenue-1-options'
import { revenue1Parts } from './revenue-1-parts'
import type {
  RevenueRenewal,
  RevenueRenewalsCondition,
  RevenueRenewalsPartsOptions,
  RevenueRenewalsPerson,
  RevenueRenewalsRow,
} from './types'

function uniqueOwners(
  records: readonly RevenueRenewal[],
): RevenueRenewalsPerson[] {
  const byId = new Map<string, RevenueRenewalsPerson>()
  for (const record of records) byId.set(record.owner.id, record.owner)
  return [...byId.values()]
}

export type Revenue1Props<
  D extends CollectionDefinition = typeof revenue1Definition,
> = Omit<
  CollectionProps<D, RevenueRenewalsPartsOptions>,
  'catalogs' | 'definition' | 'parts' | 'records'
> & {
  /** Overrides the definition of the block, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the parts map of the block, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, RevenueRenewalsPartsOptions>
  /** The page to show, already filtered, sorted and paginated. A row opens (reports `open`) only when its record sets `openable`. */
  records: readonly RevenueRenewal[]
  /** ISO currency code of the amounts; `BRL` by default. */
  currency?: string
  /** The filter conditions; when set, the chips show above the table and each change reports the `conditions` event. */
  conditions?: readonly RevenueRenewalsCondition[]
  /** The owners Assign owner and the Owner condition offer; by default the owners of `records`. */
  owners?: readonly RevenueRenewalsPerson[]
}

/** Renewals: the renewals review as a Table, with the condition chips, the saved views, the sorts, the density and the columns, and Assign owner or Move stage on the selected renewals. Controlled: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Revenue1<
  const D extends CollectionDefinition = typeof revenue1Definition,
>(props: Revenue1Props<D>): ReactNode {
  const {
    conditions,
    currency = 'BRL',
    definition = revenue1Definition,
    error,
    locale: localeProp,
    owners: ownersProp,
    parts = revenue1Parts,
    pending,
    records,
    ...rest
  } = props as unknown as Revenue1Props
  const locale = useLocaleTag(localeProp)
  const stageLabels = definition.texts.stages
  const owners = useMemo(
    () => ownersProp ?? uniqueOwners(records),
    [ownersProp, records],
  )
  const rows = useMemo(
    (): RevenueRenewalsRow[] =>
      records.map((record) => ({
        ...record,
        name: record.account.name,
        openable: record.openable === true,
      })),
    [records],
  )
  const catalogs = useMemo(
    () => ({
      owners: owners.map(({ id, imageUrl, label }) => ({
        id,
        imageUrl,
        label,
      })),
      stages: revenueRenewalsStages.map((id) => ({
        id,
        label: stageLabels[id],
      })),
    }),
    [owners, stageLabels],
  )
  const showsConditions = !error && !(pending && records.length === 0)
  const mountedParts = useMemo(
    () => ({
      ...parts,
      options: {
        ...parts.options,
        conditions: showsConditions ? conditions : undefined,
        format: createRevenueFormat(currency, locale),
        owners,
      },
    }),
    [conditions, currency, locale, owners, parts, showsConditions],
  )
  return (
    <Collection
      {...rest}
      catalogs={catalogs}
      definition={definition}
      error={error}
      locale={locale}
      parts={mountedParts}
      pending={pending}
      records={rows}
    />
  )
}
