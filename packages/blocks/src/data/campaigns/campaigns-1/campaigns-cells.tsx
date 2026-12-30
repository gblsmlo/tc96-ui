import { IconFrame } from '@tc96/primitives/icon-frame'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import { CollectionKanbanCard } from '@tc96/patterns/collection/composition/collection-record/collection-kanban-card'
import type {
  CollectionCellProps,
  CollectionRecordProps,
} from '@tc96/patterns/collection/parts'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import googleLogo from '@thesvg/icons/google'
import metaLogo from '@thesvg/icons/meta'
import tiktokLogo from '@thesvg/icons/tiktok'
import {
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import { type BrandLogo, BrandLogoImage, brandLogo } from '../shared/brand-logo'
import {
  MetricWithDelta,
  NewBuyersShare,
  RoasOfTarget,
  SpendOfBudget,
} from '../shared/campaigns-metrics'
import { fillText } from '../shared/campaigns-texts'
import type { CampaignPartsOptions } from '../shared/types'
import type { campaigns1Definition } from './campaigns-1-definition'
import { campaignStatuses } from './campaigns-options'
import { buildSparklinePath } from './sparkline'
import type { CampaignProvider, CampaignStatus } from './types'

/** The props every cell of `campaigns1Parts` receives. */
export type CampaignCellProps = CollectionCellProps<
  typeof campaigns1Definition,
  CampaignPartsOptions
>

export const campaignStatusAppearance = defineStatusAppearance<CampaignStatus>({
  active: 'in-progress',
  ended: 'done',
  learning: 'in-review',
  paused: 'todo',
})

const providerLogos: Readonly<Record<CampaignProvider, BrandLogo>> = {
  google: brandLogo(googleLogo.svg),
  meta: brandLogo(metaLogo.svg),
  tiktok: brandLogo(tiktokLogo.variants.light, tiktokLogo.variants['dark']),
}

const sparklineBox = { height: 24, width: 72 }

function ProviderMark({
  record,
  texts,
}: Pick<CampaignCellProps, 'record' | 'texts'>) {
  return (
    <>
      <IconFrame shape="rounded" size="xs">
        <BrandLogoImage logo={providerLogos[record.provider]} />
      </IconFrame>
      <span className="sr-only">{texts.providers[record.provider]}</span>
    </>
  )
}

/** The provider logo and the name of the campaign, with its description beside it when the record has one; assistive technology also reads the provider. */
export function CampaignNameCell({ record, texts }: CampaignCellProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <ProviderMark record={record} texts={texts} />
      <Text foreground="inherit" size="sm" truncate weight="medium">
        {record.name}
      </Text>
      {record.description ? (
        <Text className="flex-1" foreground="muted" size="sm" truncate>
          {record.description}
        </Text>
      ) : null}
    </div>
  )
}

/** The status of the campaign, read-only. */
export function CampaignStatusCell({ labels, record }: CampaignCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.status}
      options={dataSelectOptions(
        campaignStatuses,
        labels.options.status,
        campaignStatusAppearance,
      )}
      value={record.status}
    />
  )
}

/** The objective of the campaign. */
export function CampaignObjectiveCell({ record, texts }: CampaignCellProps) {
  return <span>{texts.objectives[record.objective]}</span>
}

/** How many times the ads were shown. */
export function CampaignImpressionsCell({
  options,
  record,
}: CampaignCellProps) {
  return (
    <Text className="tabular-nums" foreground="inherit" size="sm">
      {options.format.number(record.impressions)}
    </Text>
  )
}

/** The click-through rate. */
export function CampaignCtrCell({ options, record }: CampaignCellProps) {
  return (
    <Text className="tabular-nums" foreground="inherit" size="sm">
      {options.format.percent(record.ctr, 2)}
    </Text>
  )
}

/** The average cost of a click. */
export function CampaignCpcCell({ options, record }: CampaignCellProps) {
  return (
    <Text className="tabular-nums" foreground="inherit" size="sm">
      {options.format.money(record.cpc, 2)}
    </Text>
  )
}

/** The trend line, tinted by whether it ended above where it started; assistive technology reads the first and last values instead of the drawing. */
export function CampaignTrendCell({
  options,
  record,
  texts,
}: CampaignCellProps) {
  const points = record.trend
  const first = points[0] ?? 0
  const last = points.at(-1) ?? 0

  return (
    <span className="inline-flex items-center">
      <svg
        aria-hidden="true"
        className={cn(
          'h-6 w-18 overflow-visible',
          last >= first
            ? 'text-success-foreground'
            : 'text-destructive-foreground',
        )}
        data-slot="sparkline"
        fill="none"
        viewBox={`0 0 ${sparklineBox.width} ${sparklineBox.height}`}
      >
        <path
          d={buildSparklinePath(points, sparklineBox)}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
      </svg>
      <span className="sr-only">
        {fillText(texts.trendSummary, {
          from: options.format.number(first),
          to: options.format.number(last),
        })}
      </span>
    </span>
  )
}

/** The spend and its share of the budget. */
export function CampaignSpendCell({
  options,
  record,
  texts,
}: CampaignCellProps) {
  return (
    <SpendOfBudget
      budgetShare={record.budget > 0 ? record.spend / record.budget : 0}
      format={options.format}
      spend={record.spend}
      texts={texts}
    />
  )
}

/** The results with their change; a rise reads as favorable. */
export function CampaignResultsCell({
  options,
  record,
  texts,
}: CampaignCellProps) {
  return (
    <MetricWithDelta
      delta={record.resultsDelta}
      favorableWhen="up"
      format={options.format}
      texts={texts}
      value={options.format.number(record.results)}
    />
  )
}

/** The cost per result with its change; a fall reads as favorable. */
export function CampaignCostPerResultCell({
  options,
  record,
  texts,
}: CampaignCellProps) {
  return (
    <MetricWithDelta
      delta={record.costPerResultDelta}
      favorableWhen="down"
      format={options.format}
      texts={texts}
      value={options.format.money(record.costPerResult, 2)}
    />
  )
}

/** The ROAS and a bar marking its target. */
export function CampaignRoasCell({
  options,
  record,
  texts,
}: CampaignCellProps) {
  return (
    <RoasOfTarget
      format={options.format}
      roas={record.roas}
      target={record.roasTarget}
      texts={texts}
    />
  )
}

/** The share of new buyers as a percentage and a bar. */
export function CampaignNewBuyersCell({
  options,
  record,
  texts,
}: CampaignCellProps) {
  return (
    <NewBuyersShare
      format={options.format}
      ratio={record.newBuyers}
      texts={texts}
    />
  )
}

/** The campaign as a kanban card, with its provider before the name. */
export function CampaignCard(
  props: CollectionRecordProps<
    typeof campaigns1Definition,
    CampaignPartsOptions
  >,
) {
  return (
    <CollectionKanbanCard
      {...props}
      caption={props.record.description}
      leading={<ProviderMark record={props.record} texts={props.texts} />}
    />
  )
}
