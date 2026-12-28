import { MegaphoneIcon } from '@phosphor-icons/react'
import { formatDate, formatDateRange } from '@tc96/core/helpers/date'
import type {
  CollectionCellProps,
  CollectionRecordProps,
} from '@tc96/patterns/collection/parts'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import googleAdsLogo from '@thesvg/icons/google-ads'
import metaLogo from '@thesvg/icons/meta'
import tiktokLogo from '@thesvg/icons/tiktok'
import {
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import { type BrandLogo, BrandLogoImage, brandLogo } from '../shared/brand-logo'
import { CampaignKanbanCard } from '../shared/campaigns-kanban-card'
import { ValueWithNote } from '../shared/campaigns-metrics'
import { fillText } from '../shared/campaigns-texts'
import type { CampaignPartsOptions } from '../shared/types'
import type { campaigns3Definition } from './campaigns-3-definition'
import { marketingCampaignStatuses } from './campaigns-options'
import type {
  MarketingCampaignPlatform,
  MarketingCampaignStatus,
} from './types'

/** The props every cell of `campaigns3Parts` receives. */
export type MarketingCampaignCellProps = CollectionCellProps<
  typeof campaigns3Definition,
  CampaignPartsOptions
>

export const marketingCampaignStatusAppearance =
  defineStatusAppearance<MarketingCampaignStatus>({
    active: 'in-progress',
    archived: 'canceled',
    draft: 'backlog',
    ended: 'done',
    paused: 'todo',
  })

const platformLogos: Readonly<
  Partial<Record<MarketingCampaignPlatform, BrandLogo>>
> = {
  google_ads: brandLogo(googleAdsLogo.svg),
  meta: brandLogo(metaLogo.svg),
  tiktok: brandLogo(tiktokLogo.variants.light, tiktokLogo.variants['dark']),
}

function PlatformMark({
  platform,
}: Readonly<{ platform: MarketingCampaignPlatform }>) {
  const logo = platformLogos[platform]
  return (
    <IconFrame shape="rounded" size="xs">
      {logo ? (
        <BrandLogoImage logo={logo} />
      ) : (
        <MegaphoneIcon aria-hidden="true" />
      )}
    </IconFrame>
  )
}

/** The name of the campaign, with its code beside it. */
export function MarketingCampaignNameCell({
  record,
}: MarketingCampaignCellProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="truncate font-medium">{record.name}</span>
      <span className="min-w-0 flex-1 truncate text-muted-foreground">
        {record.code}
      </span>
    </div>
  )
}

/** The logo and the name of the platform. */
export function MarketingCampaignPlatformCell({
  labels,
  record,
}: MarketingCampaignCellProps) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <PlatformMark platform={record.platform} />
      <span className="truncate">
        {labels.options.platform[record.platform]}
      </span>
    </span>
  )
}

/** The objective of the campaign. */
export function MarketingCampaignObjectiveCell({
  labels,
  record,
}: MarketingCampaignCellProps) {
  return <span>{labels.options.objective[record.objective]}</span>
}

/** The status of the campaign, read-only. */
export function MarketingCampaignStatusCell({
  labels,
  record,
}: MarketingCampaignCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.status}
      options={dataSelectOptions(
        marketingCampaignStatuses,
        labels.options.status,
        marketingCampaignStatusAppearance,
      )}
      value={record.status}
    />
  )
}

/** The first and the last day, or only the first while the campaign has no end. */
export function MarketingCampaignPeriodCell({
  locale,
  record,
  texts,
}: MarketingCampaignCellProps) {
  const start = new Date(record.startAt)
  const options = { locale, timeZone: 'UTC' }
  return (
    <span className="whitespace-nowrap tabular-nums">
      {record.endAt
        ? formatDateRange(start, new Date(record.endAt), 'date', options)
        : fillText(texts.openPeriod, {
            start: formatDate(start, 'date', options),
          })}
    </span>
  )
}

/** The budget and what it covers: each day or the whole campaign. */
export function MarketingCampaignBudgetCell({
  options,
  record,
  texts,
}: MarketingCampaignCellProps) {
  const { budget } = record
  if (!budget)
    return <span className="text-muted-foreground">{texts.noBudget}</span>
  return (
    <ValueWithNote
      note={texts.budgetPeriods[budget.period]}
      value={options.format.money(budget.amountCents / 100, 2)}
    />
  )
}

/** The leads the campaign brought. */
export function MarketingCampaignLeadsCell({
  options,
  record,
}: MarketingCampaignCellProps) {
  return (
    <span className="tabular-nums">{options.format.number(record.leads)}</span>
  )
}

/** The leads of the campaign that signed a contract. */
export function MarketingCampaignContractsCell({
  options,
  record,
}: MarketingCampaignCellProps) {
  return (
    <span className="tabular-nums">
      {options.format.number(record.contracts)}
    </span>
  )
}

/** The campaign as a kanban card, with the fields of `layouts.kanban`. */
export function MarketingCampaignCard({
  fields,
  record,
  report,
  texts,
}: CollectionRecordProps<typeof campaigns3Definition, CampaignPartsOptions>) {
  return (
    <CampaignKanbanCard
      caption={record.code}
      fields={fields}
      leading={<PlatformMark platform={record.platform} />}
      onOpen={
        record.openable
          ? () => report({ id: record.id, type: 'open' })
          : undefined
      }
      openLabel={fillText(texts.openRecord, { label: record.name })}
      title={record.name}
    />
  )
}
