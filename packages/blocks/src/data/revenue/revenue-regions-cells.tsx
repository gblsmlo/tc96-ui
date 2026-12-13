'use client'

import {
  ArrowsInSimpleIcon,
  ArrowsOutSimpleIcon,
  DownloadSimpleIcon,
  TrendDownIcon,
  TrendUpIcon,
} from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { getInitials } from '@tc96/core/helpers/initials'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Input } from '@tc96/primitives/input'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type {
  CollectionCellProps,
  CollectionSlotProps,
  CollectionTableGroupProps,
} from '@tc96/patterns/collection/parts'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { cn } from '@tc96/utils'
import {
  DataDate,
  DataSelect,
  dataSelectOptions,
} from '../shared/properties/data-properties'
import { summarizeRegion } from './region-summary'
import { fillRevenueText } from './revenue-format'
import type { revenueRegionsDefinition } from './revenue-regions-definition'
import { revenueRegionsHealthOrder } from './revenue-regions-options'
import type {
  RevenueFormat,
  RevenueRegionsHealth,
  RevenueRegionsPartsOptions,
} from './types'

type RegionsView = typeof revenueRegionsDefinition

export type RevenueRegionsCellProps = CollectionCellProps<
  RegionsView,
  RevenueRegionsPartsOptions
>

type RegionsSlotProps = CollectionSlotProps<
  RegionsView,
  RevenueRegionsPartsOptions
>

export const revenueRegionsHealthAppearance =
  defineStatusAppearance<RevenueRegionsHealth>({
    atRisk: 'blocked',
    healthy: 'done',
    watch: 'in-review',
  })

const tileColors = [
  'var(--info-foreground)',
  'var(--success-foreground)',
  'var(--destructive-foreground)',
  'var(--foreground)',
] as const

const tileColor = (id: string) => {
  let hash = 0
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return tileColors[hash % tileColors.length]
}

/** Net revenue retention as a percentage with a trend arrow; below 1 is drawn as a decline. */
export function RevenueRegionsNrr({
  format,
  texts,
  value,
}: Readonly<{
  /** Number formats of the screen. */
  format: RevenueFormat
  /** The texts of the trend, read by screen readers. */
  texts: Pick<RevenueRegionsCellProps['texts'], 'nrrDown' | 'nrrUp'>
  /** Net revenue retention as a ratio. */
  value: number
}>) {
  const below = value < 1
  const Icon = below ? TrendDownIcon : TrendUpIcon

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 tabular-nums',
        below ? 'text-destructive-foreground' : 'text-success-foreground',
      )}
      data-below={below ? 'true' : undefined}
      data-slot="revenue-regions-nrr"
    >
      <Icon aria-hidden="true" className="size-3.5" />
      <span className="sr-only">{below ? texts.nrrDown : texts.nrrUp}</span>
      {format.percent(value)}
    </span>
  )
}

/** The account tile and name, indented under its region row. */
export function RevenueRegionsAccountCell({ record }: RevenueRegionsCellProps) {
  return (
    <span className="flex min-w-0 items-center gap-3 ps-6">
      <IconFrame
        className="font-semibold"
        color={tileColor(record.id)}
        shape="rounded"
        size="xs"
      >
        {getInitials(record.name)}
      </IconFrame>
      <span className="truncate font-medium">{record.name}</span>
    </span>
  )
}

/** The avatar and the name of the account owner. */
export function RevenueRegionsOwnerCell({ record }: RevenueRegionsCellProps) {
  const { owner } = record
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Avatar className="[--avatar-size:--spacing(6)]">
        {owner.imageUrl ? <AvatarImage alt="" src={owner.imageUrl} /> : null}
        <AvatarFallback>{getInitials(owner.label)}</AvatarFallback>
      </Avatar>
      <span className="truncate">{owner.label}</span>
    </span>
  )
}

/** The account health as a read-only status. */
export function RevenueRegionsHealthCell({
  labels,
  record,
}: RevenueRegionsCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.health}
      options={dataSelectOptions(
        revenueRegionsHealthOrder,
        labels.options.health,
        revenueRegionsHealthAppearance,
      )}
      value={record.health}
    />
  )
}

/** The annual recurring revenue of the account. */
export function RevenueRegionsArrCell({
  options,
  record,
}: RevenueRegionsCellProps) {
  return (
    <span className="font-medium tabular-nums">
      {options.format.money(record.arr)}
    </span>
  )
}

/** The net revenue retention of the account. */
export function RevenueRegionsNrrCell({
  options,
  record,
  texts,
}: RevenueRegionsCellProps) {
  return (
    <RevenueRegionsNrr
      format={options.format}
      texts={texts}
      value={record.nrr}
    />
  )
}

/** The renewal date of the account. */
export function RevenueRegionsRenewalCell({
  labels,
  locale,
  options,
  record,
}: RevenueRegionsCellProps) {
  return (
    <DataDate
      ariaLabel={labels.columns.renewal}
      displayLabel={options.format.date(record.renewal)}
      fallback="—"
      locale={locale}
      timeZone="UTC"
      value={record.renewal}
    />
  )
}

/** The region row cells: the region description under Responsável, and the ARR total, the ARR-weighted NRR and the next renewal of the region's accounts on the page. */
export function RevenueRegionsGroupCell({
  column,
  group,
  options,
  texts,
}: CollectionTableGroupProps<RegionsView, RevenueRegionsPartsOptions>) {
  if (column === 'owner')
    return (
      <span className="truncate font-normal text-muted-foreground">
        {
          options.regions.find((region) => region.id === group.value)
            ?.description
        }
      </span>
    )
  if (column !== 'arr' && column !== 'nrr' && column !== 'renewal') return null
  const totals = summarizeRegion(group.records)
  if (column === 'arr')
    return (
      <span className="font-semibold tabular-nums" data-subtotal="arr">
        {options.format.money(totals.arr)}
      </span>
    )
  if (column === 'nrr')
    return totals.nrr === null ? null : (
      <span data-subtotal="nrr">
        <RevenueRegionsNrr
          format={options.format}
          texts={texts}
          value={totals.nrr}
        />
      </span>
    )
  return totals.nextRenewal ? (
    <span className="font-normal tabular-nums" data-subtotal="renewal">
      {fillRevenueText(texts.nextRenewal, {
        date: options.format.date(totals.nextRenewal),
      })}
    </span>
  ) : null
}

/** The search field of the toolbar, drawn only when `options.search` is set: it shows that text and reports the `search` event on every keystroke. */
export function RevenueRegionsSearch({
  options,
  report,
  texts,
}: RegionsSlotProps) {
  if (options.search === undefined) return null
  return (
    <Input
      aria-label={texts.search}
      className="w-40 max-w-64 sm:w-64"
      data-slot="revenue-regions-search"
      onChange={(event) =>
        report({ event: 'search', payload: event.target.value, type: 'event' })
      }
      placeholder={texts.search}
      type="search"
      value={options.search}
    />
  )
}

/** Expandir tudo or Recolher tudo, while the table is grouped and `options.collapsible` is set, reporting the `collapseGroups` event with the next collapsed region ids; Exportar, with `options.exportable`, reporting the `export` event. */
export function RevenueRegionsToolbarActions({
  options,
  records,
  report,
  state,
  texts,
}: RegionsSlotProps) {
  const onPage = new Set(records.map((record) => record.regionId))
  const regionIds = options.regions
    .filter((region) => onPage.has(region.id))
    .map((region) => region.id)
  const allCollapsed =
    regionIds.length > 0 &&
    regionIds.every((id) => state.collapsedGroupIds.includes(id))
  const ToggleIcon = allCollapsed ? ArrowsOutSimpleIcon : ArrowsInSimpleIcon
  const collapsible = options.collapsible && state.groupBy !== null

  return (
    <>
      {collapsible ? (
        <ToolbarButton
          onClick={() =>
            report({
              event: 'collapseGroups',
              payload: allCollapsed ? [] : regionIds,
              type: 'event',
            })
          }
          render={<Button type="button" variant="outline" />}
        >
          <ToggleIcon aria-hidden="true" />
          {allCollapsed ? texts.expandAll : texts.collapseAll}
        </ToolbarButton>
      ) : null}
      {options.exportable ? (
        <ToolbarButton
          onClick={() =>
            report({ event: 'export', payload: null, type: 'event' })
          }
          render={<Button type="button" variant="outline" />}
        >
          <DownloadSimpleIcon aria-hidden="true" />
          {texts.export}
        </ToolbarButton>
      ) : null}
    </>
  )
}
