'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import type { CollectionViewInput } from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo } from 'react'
import { sortByRegion } from './region-summary'
import { createRevenueFormat } from './revenue-format'
import { revenueParts } from './revenue-parts'
import type { revenueRegionsView } from './revenue-regions-view'
import { revenueRenewalsStages } from './revenue-renewals-options'
import type { revenueRenewalsView } from './revenue-renewals-view'
import { revenueViews } from './revenue-views'
import type {
  RevenueRegion,
  RevenueRegionsAccount,
  RevenueRegionsPartsOptions,
  RevenueRenewal,
  RevenueRenewalsCondition,
  RevenueRenewalsPartsOptions,
  RevenueRenewalsPerson,
  RevenueRenewalsRow,
} from './types'

type RevenueViews = typeof revenueViews

type RevenueContext = keyof RevenueViews

type RevenueDefinitionOf<
  D extends CollectionViewInput | undefined,
  K extends RevenueContext,
> = D extends CollectionViewInput ? D : RevenueViews[K]

type RevenueContextProps<
  K extends RevenueContext,
  D extends CollectionViewInput,
  TOptions,
  TRecord,
> = Omit<
  CollectionViewProps<D, TOptions>,
  'catalogs' | 'definition' | 'parts' | 'records'
> & {
  /** The screen: `renewals` is the renewals review with condition chips, saved views and bulk actions on the selected renewals; `regions` is the revenue book grouped by region with each region's subtotals on its group row. */
  context: K
  /** Overrides the context's definition, typically produced with `extendCollectionView`. */
  definition?: D
  /** Overrides the context's parts map, typically produced with `defineCollectionParts`. */
  parts?: CollectionViewParts<NoInfer<D>, TOptions>
  /** The page to show, already filtered, sorted and paginated. A row opens (reports `open`) only when its record sets `openable`. */
  records: readonly TRecord[]
  /** ISO currency code of the amounts; `BRL` by default. */
  currency?: string
}

export type RevenueRenewalsProps<
  D extends CollectionViewInput = typeof revenueRenewalsView,
> = RevenueContextProps<
  'renewals',
  D,
  RevenueRenewalsPartsOptions,
  RevenueRenewal
> & {
  /** The filter conditions; when set, the chips show above the table and each change reports the `conditions` event. */
  conditions?: readonly RevenueRenewalsCondition[]
  /** The owners Atribuir responsável and the Responsável condition offer; by default the owners of `records`. */
  owners?: readonly RevenueRenewalsPerson[]
}

export type RevenueRegionsProps<
  D extends CollectionViewInput = typeof revenueRegionsView,
> = RevenueContextProps<
  'regions',
  D,
  RevenueRegionsPartsOptions,
  RevenueRegionsAccount
> & {
  /** The groups, in display order. Records are drawn in this order, and a record whose `regionId` names no region gets no group row. */
  regions: readonly RevenueRegion[]
  /** The search text; when set, the toolbar shows the search field, which reports the `search` event on every keystroke. */
  search?: string
}

export type RevenueProps<
  D extends CollectionViewInput | undefined = undefined,
> =
  | RevenueRegionsProps<RevenueDefinitionOf<D, 'regions'>>
  | RevenueRenewalsProps<RevenueDefinitionOf<D, 'renewals'>>

function uniqueOwners(
  records: readonly RevenueRenewal[],
): RevenueRenewalsPerson[] {
  const byId = new Map<string, RevenueRenewalsPerson>()
  for (const record of records) byId.set(record.owner.id, record.owner)
  return [...byId.values()]
}

function RevenueRenewals({
  conditions,
  context,
  currency = 'BRL',
  definition,
  error,
  locale = 'pt-BR',
  owners: ownersProp,
  parts,
  pending,
  records,
  ...rest
}: RevenueRenewalsProps) {
  const activeDefinition = definition ?? revenueViews.renewals
  const stageLabels = activeDefinition.texts.stages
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
  const base = parts ?? revenueParts.renewals
  const showsConditions = !error && !(pending && records.length === 0)
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: {
        ...base.options,
        conditions: showsConditions ? conditions : undefined,
        format: createRevenueFormat(currency, locale),
        owners,
      },
    }),
    [base, conditions, currency, locale, owners, showsConditions],
  )
  return (
    <CollectionView
      key={context}
      {...rest}
      catalogs={catalogs}
      definition={activeDefinition}
      error={error}
      locale={locale}
      parts={mountedParts}
      pending={pending}
      records={rows}
    />
  )
}

function RevenueRegions({
  context,
  currency = 'BRL',
  definition,
  locale = 'pt-BR',
  onAction,
  parts,
  records,
  regions,
  search,
  state,
  ...rest
}: RevenueRegionsProps) {
  const rows = useMemo(
    () =>
      sortByRegion(
        records,
        regions.map((region) => region.id),
      ).map((record) => ({ ...record, openable: record.openable === true })),
    [records, regions],
  )
  const catalogs = useMemo(
    () => ({ regions: regions.map(({ id, label }) => ({ id, label })) }),
    [regions],
  )
  const base = parts ?? revenueParts.regions
  const exportable = onAction !== undefined
  const collapsible = exportable && state !== undefined
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: {
        ...base.options,
        collapsible,
        exportable,
        format: createRevenueFormat(currency, locale),
        regions,
        search,
      },
    }),
    [base, collapsible, currency, exportable, locale, regions, search],
  )
  return (
    <CollectionView
      key={context}
      {...rest}
      catalogs={catalogs}
      definition={definition ?? revenueViews.regions}
      locale={locale}
      onAction={onAction}
      parts={mountedParts}
      records={rows}
      state={state}
    />
  )
}

/**
 * The one revenue block, built on `CollectionView` with one definition and one
 * parts map per `context` (`revenueViews` and `revenueParts`); changing
 * `context` mounts the screen anew. `renewals` is the renewals review: condition
 * chips, saved views, sort, density, columns and Atribuir responsável or Mover
 * etapa on the selected renewals. `regions` is the revenue book grouped by
 * region, each region row carrying the ARR total, the ARR-weighted NRR and the
 * next renewal of its accounts on the page. Controlled: it never fetches,
 * filters, sorts, pages or edits records; every gesture reaches `onStateChange`
 * or `onAction`. Exportar shows with `onAction`, and Expandir tudo or Recolher
 * tudo with `onAction` and `state`.
 */
export function Revenue<
  const D extends CollectionViewInput | undefined = undefined,
>(props: RevenueProps<D>): ReactNode {
  const loose = props as unknown as RevenueProps
  switch (loose.context) {
    case 'regions':
      return <RevenueRegions {...loose} />
    case 'renewals':
      return <RevenueRenewals {...loose} />
  }
}
