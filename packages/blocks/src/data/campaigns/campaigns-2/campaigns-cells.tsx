import { FolderIcon, ImageIcon, SquaresFourIcon } from '@phosphor-icons/react'
import type {
  CollectionCellProps,
  CollectionRecordProps,
} from '@tc96/patterns/collection/parts'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import facebookLogo from '@thesvg/icons/facebook'
import instagramLogo from '@thesvg/icons/instagram'
import messengerLogo from '@thesvg/icons/messenger'
import metaLogo from '@thesvg/icons/meta'
import threadsLogo from '@thesvg/icons/threads'
import whatsappLogo from '@thesvg/icons/whatsapp'
import {
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import { type BrandLogo, BrandLogoImage, brandLogo } from '../shared/brand-logo'
import { CampaignKanbanCard } from '../shared/campaigns-kanban-card'
import { fillText } from '../shared/campaigns-texts'
import {
  MetricWithDelta,
  NewBuyersShare,
  RoasOfTarget,
  SpendOfBudget,
  ValueWithNote,
} from '../shared/campaigns-metrics'
import type { CampaignPartsOptions } from '../shared/types'
import type { campaigns2Definition } from './campaigns-2-definition'
import type { MetaCampaign, MetaCampaignStatus, MetaPlatform } from './types'

/** The props every cell of `campaigns2Parts` receives. */
export type MetaCampaignCellProps = CollectionCellProps<
  typeof campaigns2Definition,
  CampaignPartsOptions
>

type Delivery = MetaCampaignStatus | 'learning' | 'learning-limited'

const deliveryAppearance = defineStatusAppearance<Delivery>({
  active: 'in-progress',
  'ad-set-paused': 'todo',
  archived: 'done',
  'campaign-paused': 'todo',
  disapproved: 'blocked',
  'in-process': 'in-review',
  learning: 'in-review',
  'learning-limited': 'in-review',
  paused: 'todo',
  'pending-billing-info': 'in-review',
  'pending-review': 'in-review',
  preapproved: 'in-review',
  'with-issues': 'blocked',
})

const levelIcons = {
  ad: ImageIcon,
  'ad-set': SquaresFourIcon,
  campaign: FolderIcon,
} as const

const platformLogos: Readonly<Record<MetaPlatform, BrandLogo>> = {
  'audience-network': brandLogo(metaLogo.svg),
  facebook: brandLogo(facebookLogo.svg),
  instagram: brandLogo(instagramLogo.svg),
  messenger: brandLogo(messengerLogo.svg),
  threads: brandLogo(threadsLogo.variants.light, threadsLogo.variants['dark']),
  whatsapp: brandLogo(whatsappLogo.svg),
}

/** An active ad set in the learning phase shows the phase in place of the status. */
const deliveryOf = ({ learning, status }: MetaCampaign): Delivery => {
  if (status !== 'active') return status
  if (learning === 'learning') return 'learning'
  return learning === 'fail' ? 'learning-limited' : status
}

function EmptyCell({ label }: Readonly<{ label: string }>) {
  return (
    <span className="text-muted-foreground">
      <span aria-hidden="true">–</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

function NumberCell({ children }: Readonly<{ children: string }>) {
  return <span className="tabular-nums">{children}</span>
}

function LevelMark({
  record,
  texts,
}: Pick<MetaCampaignCellProps, 'record' | 'texts'>) {
  const Icon = levelIcons[record.level]
  return (
    <>
      <IconFrame shape="rounded" size="xs">
        <Icon aria-hidden="true" />
      </IconFrame>
      <span className="sr-only">{texts.levels[record.level]}</span>
    </>
  )
}

/** The icon of the level and the name; assistive technology also reads the level. */
export function MetaCampaignNameCell({ record, texts }: MetaCampaignCellProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <LevelMark record={record} texts={texts} />
      <span className="truncate font-medium">{record.name}</span>
    </div>
  )
}

/** The effective status, or the learning phase of an active ad set. Read-only. */
export function MetaCampaignStatusCell({
  labels,
  record,
  texts,
}: MetaCampaignCellProps) {
  const delivery = deliveryOf(record)
  return (
    <DataSelect
      ariaLabel={labels.columns.status}
      options={dataSelectOptions(
        [delivery],
        {
          ...texts.statuses,
          learning: texts.learning.learning,
          'learning-limited': texts.learning.fail,
        },
        deliveryAppearance,
      )}
      value={delivery}
    />
  )
}

/** The objective, which only a campaign has. */
export function MetaCampaignObjectiveCell({
  labels,
  record,
  texts,
}: MetaCampaignCellProps) {
  return record.objective ? (
    <span>{labels.options.objective[record.objective]}</span>
  ) : (
    <EmptyCell label={texts.notAtThisLevel} />
  )
}

/** The budget with its period; a campaign or an ad set without one says which level holds it. */
export function MetaCampaignBudgetCell({
  options,
  record,
  texts,
}: MetaCampaignCellProps) {
  if (record.budget)
    return (
      <ValueWithNote
        note={texts.budgetPeriods[record.budget.period]}
        value={options.format.money(record.budget.amount)}
      />
    )
  if (record.level === 'ad') return <EmptyCell label={texts.notAtThisLevel} />
  return (
    <span className="block truncate text-muted-foreground">
      {record.level === 'campaign'
        ? texts.budgetSource['ad-set']
        : texts.budgetSource.campaign}
    </span>
  )
}

/** The logos of the platforms an ad set runs on, or that it runs on all of them. */
export function MetaCampaignPlatformsCell({
  record,
  texts,
}: MetaCampaignCellProps) {
  if (record.level !== 'ad-set')
    return <EmptyCell label={texts.notAtThisLevel} />
  if (!record.platforms?.length) return <span>{texts.allPlatforms}</span>
  return (
    <span className="flex items-center gap-1.5">
      {record.platforms.map((platform) => (
        <span key={platform} title={texts.platforms[platform]}>
          <BrandLogoImage logo={platformLogos[platform]} />
          <span className="sr-only">{texts.platforms[platform]}</span>
        </span>
      ))}
    </span>
  )
}

/** Where a click leads, which only an ad set has. */
export function MetaCampaignDestinationCell({
  record,
  texts,
}: MetaCampaignCellProps) {
  return record.destination ? (
    <span>{texts.destinations[record.destination]}</span>
  ) : (
    <EmptyCell label={texts.notAtThisLevel} />
  )
}

/** The amount spent and its share of the budget. */
export function MetaCampaignSpendCell({
  options,
  record,
  texts,
}: MetaCampaignCellProps) {
  return (
    <SpendOfBudget
      budgetShare={record.budgetShare}
      format={options.format}
      spend={record.spend}
      texts={texts}
    />
  )
}

/** How many times the ads were shown. */
export function MetaCampaignImpressionsCell({
  options,
  record,
}: MetaCampaignCellProps) {
  return <NumberCell>{options.format.number(record.impressions)}</NumberCell>
}

/** How many accounts saw the ads. */
export function MetaCampaignReachCell({
  options,
  record,
}: MetaCampaignCellProps) {
  return <NumberCell>{options.format.number(record.reach)}</NumberCell>
}

/** The results of the objective with their change; a rise reads as favorable. */
export function MetaCampaignResultsCell({
  options,
  record,
  texts,
}: MetaCampaignCellProps) {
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
export function MetaCampaignCostPerResultCell({
  options,
  record,
  texts,
}: MetaCampaignCellProps) {
  return record.costPerResult === undefined ? (
    <EmptyCell label={texts.noResult} />
  ) : (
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
export function MetaCampaignRoasCell({
  options,
  record,
  texts,
}: MetaCampaignCellProps) {
  return record.roas === undefined ? (
    <EmptyCell label={texts.noSales} />
  ) : (
    <RoasOfTarget
      format={options.format}
      roas={record.roas}
      target={record.roasTarget}
      texts={texts}
    />
  )
}

/** The share of new buyers as a percentage and a bar. */
export function MetaCampaignNewBuyersCell({
  options,
  record,
  texts,
}: MetaCampaignCellProps) {
  return record.newBuyers === undefined ? (
    <EmptyCell label={texts.noSales} />
  ) : (
    <NewBuyersShare
      format={options.format}
      ratio={record.newBuyers}
      texts={texts}
    />
  )
}

/** The campaign as a kanban card, with the fields of `layouts.kanban` and how many ad sets and ads it has. */
export function MetaCampaignCard({
  fields,
  options,
  record,
  report,
  subRecords,
  texts,
}: CollectionRecordProps<typeof campaigns2Definition, CampaignPartsOptions>) {
  const adSets = record.children ?? []
  return (
    <CampaignKanbanCard
      caption={
        subRecords
          ? fillText(texts.adSetsAndAds, {
              ads: options.format.number(
                adSets.reduce(
                  (sum, { children = [] }) => sum + children.length,
                  0,
                ),
              ),
              adSets: options.format.number(adSets.length),
            })
          : undefined
      }
      fields={fields}
      leading={<LevelMark record={record} texts={texts} />}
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
