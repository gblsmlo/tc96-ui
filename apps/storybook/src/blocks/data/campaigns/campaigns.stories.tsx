import {
  ArchiveIcon,
  ArrowDownIcon,
  ArrowSquareOutIcon,
  ArrowUpIcon,
  BroadcastIcon,
  CopyIcon,
  DownloadSimpleIcon,
  FolderIcon,
  ImageIcon,
  MegaphoneIcon,
  PauseIcon,
  PulseIcon,
  SquaresFourIcon,
  TargetIcon,
} from '@phosphor-icons/react'
import { formatDate, formatDateRange } from '@tc96/core/helpers/date'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import type { campaigns1Texts } from '@tc96/locales/pt-BR/blocks/data/campaigns'
import {
  Amount,
  Collection,
  type CollectionCellProps,
  CollectionKanbanCard,
  type CollectionProps,
  type CollectionRecordProps,
  defineCollectionParts,
  initialCollectionState,
  RecordPreviewView,
  SelectProperty,
} from '@tc96/patterns'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { Gauge } from '@tc96/primitives/gauge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { type ComponentType, type ReactNode, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  applyRecordsAction,
  type CollectionRules,
  pageOfRecords,
} from '../shared/collection-records.ts'
import {
  type BrandLogo,
  platformLogos,
  providerLogos,
} from './fixtures/brand-logos.ts'
import {
  campaigns,
  campaignSavedViews,
  campaignsCollection,
  campaignsRules,
  campaignStatusOptions,
} from './fixtures/campaigns-1.ts'
import {
  adCampaigns,
  adSavedViews,
  adsCollection,
  adsRules,
  adStatusOptions,
  withAdStatus,
} from './fixtures/campaigns-2.ts'
import {
  campaignPreviewIcons,
  campaignPreviewSchema,
  campaignPreviewValue,
  marketingCampaigns,
  marketingCollection,
  marketingRules,
  marketingSavedViews,
  marketingStatusOptions,
} from './fixtures/campaigns-3.ts'

function useCampaigns<
  D extends CollectionDefinition,
  TRecord extends { readonly id: string; readonly name: string },
>(
  definition: D,
  sample: readonly TRecord[],
  rules: CollectionRules<TRecord>,
  savedViews: readonly { readonly id: string; readonly settings: object }[],
  expandedIds: readonly string[] = [],
) {
  const [initial] = useState(() => initialCollectionState(definition))
  const [state, setState] = useState({ ...initial, expandedIds })
  const [records, setRecords] = useState(sample)
  const { page, ...shown } = pageOfRecords(records, state, rules)
  return {
    apply: (action: object) =>
      setRecords((current) => applyRecordsAction(current, action, rules)),
    change: (ids: readonly string[], patch: (record: TRecord) => TRecord) =>
      setRecords((current) =>
        current.map((record) =>
          ids.includes(record.id) ? patch(record) : record,
        ),
      ),
    changeState: (next: typeof state, { type }: { readonly type: string }) => {
      const { savedViewId } = next
      const view = savedViews.find(({ id }) => id === savedViewId)
      if (type === 'savedView')
        setState({ ...initial, ...view?.settings, savedViewId })
      else if (type === 'view')
        setState({ ...next, filters: initial.filters, sort: initial.sort })
      else setState(next)
    },
    duplicate: (ids: readonly string[]) =>
      setRecords((current) =>
        current.flatMap((record) => {
          const id = `${record.id}-${current.length}`
          const copy = { ...record, id, name: `${record.name} (cópia)` }
          return ids.includes(record.id) ? [record, copy] : record
        }),
      ),
    shown: { ...shown, state: { ...state, page } },
  }
}

const money = { currency: 'BRL', maximumFractionDigits: 0 } as const
const count = { maximumFractionDigits: 0, style: 'decimal' } as const
const oneDigit = { minimumFractionDigits: 1, style: 'decimal' } as const
const percent = { maximumFractionDigits: 0, style: 'percent' } as const

interface MetricCell {
  labels: { columns: { newBuyers: string } }
  locale: string
  record: {
    budgetShare: number
    costPerResult?: number
    costPerResultDelta?: number
    newBuyers?: number
    reachesTarget?: boolean
    results: number
    resultsDelta?: number
    roas?: number
    roasTarget?: number
    spend: number
  }
  texts: Pick<
    typeof campaigns1Texts.texts,
    'delta' | 'newBuyersShare' | 'ofBudget' | 'roasOfTarget'
  > & { noResult?: string; noSales?: string }
}

function LogoImage({ onDark, onLight }: Readonly<BrandLogo>) {
  return (
    <>
      <img alt="" className="size-4 object-contain dark:hidden" src={onLight} />
      <img
        alt=""
        className="hidden size-4 object-contain dark:block"
        src={onDark}
      />
    </>
  )
}

function CampaignName({
  leading,
  name,
  trailing,
}: Readonly<{ leading?: ReactNode; name: string; trailing?: ReactNode }>) {
  return (
    <Stack align="center" className="min-w-0" direction="row" gap="3">
      {leading}
      <Text foreground="inherit" size="sm" truncate weight="medium">
        {name}
      </Text>
      {trailing}
    </Stack>
  )
}

function ValueWithNote({
  note,
  ...amount
}: Readonly<{ format: AmountFormatOptions; note: string; value: number }>) {
  return (
    <Stack
      align="center"
      className="min-w-0 gap-1.5 whitespace-nowrap"
      direction="row"
      gap="0"
    >
      <Amount className="shrink-0" {...amount} />
      <span className="min-w-0 truncate text-muted-foreground tabular-nums">
        {note}
      </span>
    </Stack>
  )
}

function EmptyCell({ label }: Readonly<{ label?: string }>) {
  return (
    <Text foreground="muted" size="sm">
      <span aria-hidden="true">–</span>
      <span className="sr-only">{label}</span>
    </Text>
  )
}

function SpendCell({ locale, record, texts }: MetricCell) {
  const share = formatAmount(record.budgetShare, { ...percent, locale })
  return (
    <ValueWithNote
      format={{ ...money, locale }}
      note={texts.ofBudget.replace('{percent}', share)}
      value={record.spend}
    />
  )
}

function MetricWithDelta({
  children,
  delta,
  locale,
  lowerIsBetter = false,
  texts,
}: Readonly<
  Pick<MetricCell, 'locale' | 'texts'> & {
    children: ReactNode
    delta: number | undefined
    lowerIsBetter?: boolean
  }
>) {
  const direction = delta !== undefined && delta < 0 ? 'down' : 'up'
  const Icon = direction === 'down' ? ArrowDownIcon : ArrowUpIcon
  const favorable = (direction === 'down') === lowerIsBetter
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      {children}
      {delta === undefined ? null : (
        <span
          className={cn(
            'inline-flex items-center gap-0.5 tabular-nums',
            favorable
              ? 'text-success-foreground'
              : 'text-destructive-foreground',
          )}
        >
          <Icon aria-hidden="true" className="size-3" />
          <span className="sr-only">
            {
              texts.delta[direction][favorable ? 'favorable' : 'unfavorable']
            }{' '}
          </span>
          {formatAmount(Math.abs(delta), {
            locale,
            maximumFractionDigits: 1,
            style: 'percent',
          })}
        </span>
      )}
    </span>
  )
}

function ResultsCell({ locale, record, texts }: MetricCell) {
  return (
    <MetricWithDelta delta={record.resultsDelta} locale={locale} texts={texts}>
      <Amount format={{ ...count, locale }} value={record.results} />
    </MetricWithDelta>
  )
}

function CostPerResultCell({ locale, record, texts }: MetricCell) {
  const { costPerResult, costPerResultDelta } = record
  if (!costPerResult) return <EmptyCell label={texts.noResult} />
  return (
    <MetricWithDelta
      delta={costPerResultDelta}
      locale={locale}
      lowerIsBetter
      texts={texts}
    >
      <Amount format={{ currency: 'BRL', locale }} value={costPerResult} />
    </MetricWithDelta>
  )
}

function RoasCell({ locale, record, texts }: MetricCell) {
  const { reachesTarget, roas, roasTarget } = record
  if (!roas || !roasTarget) return <EmptyCell label={texts.noSales} />
  const scale = Math.max(roas, roasTarget, 1) * 1.25
  const timesOf = (ratio: number) =>
    `${formatAmount(ratio, { ...oneDigit, locale })}x`
  return (
    <Stack align="center" direction="row">
      <span
        aria-hidden="true"
        className="relative block h-2 w-16 shrink-0 rounded-full bg-muted"
      >
        <span
          className={cn(
            'absolute inset-y-0 start-0 block rounded-full',
            reachesTarget ? 'bg-success' : 'bg-warning',
          )}
          style={{ width: `${(roas / scale) * 100}%` }}
        />
        <span
          className="-inset-y-0.5 absolute block w-0.5 bg-foreground"
          style={{ insetInlineStart: `${(roasTarget / scale) * 100}%` }}
        />
      </span>
      <Text
        aria-hidden="true"
        className="tabular-nums"
        foreground="inherit"
        size="sm"
      >
        {timesOf(roas)}
      </Text>
      <span className="sr-only">
        {texts.roasOfTarget
          .replace('{value}', timesOf(roas))
          .replace('{target}', timesOf(roasTarget))}
      </span>
    </Stack>
  )
}

function NewBuyersCell({ labels, locale, record, texts }: MetricCell) {
  const share = record.newBuyers
  if (share === undefined) return <EmptyCell label={texts.noSales} />
  const value = formatAmount(share, { ...percent, locale })
  return (
    <Stack align="center" direction="row">
      <Gauge
        aria-label={labels.columns.newBuyers}
        className="w-16 shrink-0"
        getAriaValueText={() =>
          texts.newBuyersShare.replace('{percent}', value)
        }
        max={1}
        value={share}
      />
      <Text
        aria-hidden="true"
        className="tabular-nums"
        foreground="inherit"
        size="sm"
      >
        {value}
      </Text>
    </Stack>
  )
}

type CampaignCell = CollectionCellProps<typeof campaignsCollection>

function ProviderMark({
  record,
  texts,
}: Pick<CampaignCell, 'record' | 'texts'>) {
  return (
    <>
      <IconFrame shape="rounded" size="xs">
        <LogoImage {...providerLogos[record.provider]} />
      </IconFrame>
      <span className="sr-only">{texts.providers[record.provider]}</span>
    </>
  )
}

const sparkline = { height: 24, inset: 2, width: 72 }

function TrendCell({ locale, record, texts }: CampaignCell) {
  const { height, inset, width } = sparkline
  const { trend } = record
  const [first = 0, last = 0] = [trend[0], trend.at(-1)]
  const lowest = Math.min(...trend)
  const step = (width - inset * 2) / (trend.length - 1)
  const rise = (height - inset * 2) / (Math.max(...trend) - lowest)
  const points = trend.map(
    (value, index) =>
      `${inset + index * step},${height - inset - (value - lowest) * rise}`,
  )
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
        fill="none"
        viewBox={`0 0 ${width} ${height}`}
      >
        <polyline
          points={points.join(' ')}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
      </svg>
      <span className="sr-only">
        {texts.trendSummary
          .replace('{from}', formatAmount(first, { ...count, locale }))
          .replace('{to}', formatAmount(last, { ...count, locale }))}
      </span>
    </span>
  )
}

const campaignsParts = defineCollectionParts(campaignsCollection, {
  cells: {
    campaign: ({ record, texts }: CampaignCell) => (
      <CampaignName
        leading={<ProviderMark record={record} texts={texts} />}
        name={record.name}
      />
    ),
    costPerResult: CostPerResultCell,
    cpc: ({ locale, record }: CampaignCell) => (
      <Amount format={{ currency: 'BRL', locale }} value={record.cpc} />
    ),
    ctr: ({ locale, record }: CampaignCell) => (
      <Amount format={{ locale, style: 'percent' }} value={record.ctr} />
    ),
    impressions: ({ locale, record }: CampaignCell) => (
      <Amount format={{ ...count, locale }} value={record.impressions} />
    ),
    newBuyers: NewBuyersCell,
    objective: ({ record, texts }: CampaignCell) => (
      <Text foreground="inherit" size="sm">
        {texts.objectives[record.objective]}
      </Text>
    ),
    results: ResultsCell,
    roas: RoasCell,
    spend: SpendCell,
    status: ({ labels, record }: CampaignCell) => (
      <SelectProperty
        ariaLabel={labels.columns.status}
        options={campaignStatusOptions}
        value={record.status}
        variant="plain"
      />
    ),
    trend: TrendCell,
  },
  icons: {
    duplicate: CopyIcon,
    export: DownloadSimpleIcon,
    objective: TargetIcon,
    open: ArrowSquareOutIcon,
    pause: PauseIcon,
    provider: MegaphoneIcon,
    status: PulseIcon,
  },
  records: {
    kanban: (props: CollectionRecordProps<typeof campaignsCollection>) => (
      <CollectionKanbanCard
        {...props}
        leading={<ProviderMark record={props.record} texts={props.texts} />}
      />
    ),
  },
})

type AdCell = CollectionCellProps<typeof adsCollection>

const levelIcons = {
  ad: ImageIcon,
  'ad-set': SquaresFourIcon,
  campaign: FolderIcon,
}

function LevelMark({ record, texts }: Pick<AdCell, 'record' | 'texts'>) {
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

function AdBudgetCell({ locale, record, texts }: AdCell) {
  const { budget, level } = record
  if (budget)
    return (
      <ValueWithNote
        format={{ ...money, locale }}
        note={texts.budgetPeriods[budget.period]}
        value={budget.amount}
      />
    )
  if (level === 'ad') return <EmptyCell label={texts.notAtThisLevel} />
  return (
    <Text className="block" foreground="muted" size="sm" truncate>
      {texts.budgetSource[level === 'campaign' ? 'ad-set' : 'campaign']}
    </Text>
  )
}

function AdPlatformsCell({ record, texts }: AdCell) {
  if (record.level !== 'ad-set')
    return <EmptyCell label={texts.notAtThisLevel} />
  if (!record.platforms)
    return (
      <Text foreground="inherit" size="sm">
        {texts.allPlatforms}
      </Text>
    )
  return (
    <Stack align="center" className="gap-1.5" direction="row" gap="0">
      {record.platforms.map((platform) => (
        <span key={platform} title={texts.platforms[platform]}>
          <LogoImage {...platformLogos[platform]} />
          <span className="sr-only">{texts.platforms[platform]}</span>
        </span>
      ))}
    </Stack>
  )
}

const adsParts = defineCollectionParts(adsCollection, {
  cells: {
    budget: AdBudgetCell,
    costPerResult: CostPerResultCell,
    destination: ({ record, texts }: AdCell) =>
      record.destination ? (
        <Text foreground="inherit" size="sm">
          {texts.destinations[record.destination]}
        </Text>
      ) : (
        <EmptyCell label={texts.notAtThisLevel} />
      ),
    impressions: ({ locale, record }: AdCell) => (
      <Amount format={{ ...count, locale }} value={record.impressions} />
    ),
    name: ({ record, texts }: AdCell) => (
      <CampaignName
        leading={<LevelMark record={record} texts={texts} />}
        name={record.name}
      />
    ),
    newBuyers: NewBuyersCell,
    objective: ({ labels, record, texts }: AdCell) =>
      record.objective ? (
        <Text foreground="inherit" size="sm">
          {labels.options.objective[record.objective]}
        </Text>
      ) : (
        <EmptyCell label={texts.notAtThisLevel} />
      ),
    platforms: AdPlatformsCell,
    reach: ({ locale, record }: AdCell) => (
      <Amount format={{ ...count, locale }} value={record.reach} />
    ),
    results: ResultsCell,
    roas: RoasCell,
    spend: SpendCell,
    status: ({ labels, record }: AdCell) => (
      <SelectProperty
        ariaLabel={labels.columns.status}
        options={adStatusOptions}
        value={(record.status === 'active' && record.learning) || record.status}
        variant="plain"
      />
    ),
  },
  icons: {
    duplicate: CopyIcon,
    export: DownloadSimpleIcon,
    objective: TargetIcon,
    open: ArrowSquareOutIcon,
    pause: PauseIcon,
    platform: BroadcastIcon,
    status: PulseIcon,
  },
  records: {
    kanban: (props: CollectionRecordProps<typeof adsCollection>) => {
      const { record, subRecords, texts } = props
      return (
        <CollectionKanbanCard
          {...props}
          caption={
            subRecords &&
            texts.adSetsAndAds
              .replace('{adSets}', String(record.children?.length))
              .replace('{ads}', String(record.ads))
          }
          footer={null}
          leading={<LevelMark record={record} texts={texts} />}
        />
      )
    },
  },
})

type MarketingCell = CollectionCellProps<typeof marketingCollection>

function PlatformMark({
  platform,
}: Readonly<{ platform: MarketingCell['record']['platform'] }>) {
  return (
    <IconFrame shape="rounded" size="xs">
      {platform === 'other' ? (
        <MegaphoneIcon aria-hidden="true" />
      ) : (
        <LogoImage {...providerLogos[platform]} />
      )}
    </IconFrame>
  )
}

function PeriodCell({ locale, record, texts }: MarketingCell) {
  const start = new Date(record.startAt)
  const options = { locale, timeZone: 'UTC' }
  return (
    <Text
      className="whitespace-nowrap tabular-nums"
      foreground="inherit"
      size="sm"
    >
      {record.endAt
        ? formatDateRange(start, new Date(record.endAt), 'date', options)
        : texts.openPeriod.replace(
            '{start}',
            formatDate(start, 'date', options),
          )}
    </Text>
  )
}

const marketingParts = defineCollectionParts(marketingCollection, {
  cells: {
    budget: ({ locale, record: { budget }, texts }: MarketingCell) =>
      budget ? (
        <ValueWithNote
          format={{ currency: 'BRL', locale }}
          note={texts.budgetPeriods[budget.period]}
          value={budget.cents / 100}
        />
      ) : (
        <Text foreground="muted" size="sm">
          {texts.noBudget}
        </Text>
      ),
    campaign: ({ record }: MarketingCell) => (
      <CampaignName
        name={record.name}
        trailing={
          <Text className="flex-1" foreground="muted" size="sm" truncate>
            {record.code}
          </Text>
        }
      />
    ),
    contracts: ({ locale, record }: MarketingCell) => (
      <Amount format={{ ...count, locale }} value={record.contracts} />
    ),
    leads: ({ locale, record }: MarketingCell) => (
      <Amount format={{ ...count, locale }} value={record.leads} />
    ),
    objective: ({ labels, record }: MarketingCell) => (
      <Text foreground="inherit" size="sm">
        {labels.options.objective[record.objective]}
      </Text>
    ),
    period: PeriodCell,
    platform: ({ labels, record }: MarketingCell) => (
      <Stack align="center" className="min-w-0" direction="row">
        <PlatformMark platform={record.platform} />
        <Text foreground="inherit" size="sm" truncate>
          {labels.options.platform[record.platform]}
        </Text>
      </Stack>
    ),
    status: ({ labels, record }: MarketingCell) => (
      <SelectProperty
        ariaLabel={labels.columns.status}
        options={marketingStatusOptions}
        value={record.status}
        variant="plain"
      />
    ),
  },
  icons: {
    archive: ArchiveIcon,
    export: DownloadSimpleIcon,
    objective: TargetIcon,
    open: ArrowSquareOutIcon,
    pause: PauseIcon,
    platform: MegaphoneIcon,
    status: PulseIcon,
  },
  records: {
    kanban: (props: CollectionRecordProps<typeof marketingCollection>) => (
      <CollectionKanbanCard
        {...props}
        caption={props.record.code}
        leading={<PlatformMark platform={props.record.platform} />}
      />
    ),
  },
})

/** The campaigns of a business, by their numbers, by the structure of the ad account or by the plan. */
const meta = preview.meta({
  component: Collection as ComponentType<{ locale?: string }>,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 1200 } },
    layout: 'padded',
  },
  title: 'Blocks/Data/Campaigns',
})

/** For campaigns of several ad providers compared by spend, results and return against the target. */
export const Campaigns1 = meta
  .type<{ args: CollectionProps<typeof campaignsCollection> }>()
  .story({
    args: {
      definition: campaignsCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: campaignsParts,
      records: campaigns,
      savedViews: campaignSavedViews,
    },
    name: 'Campaigns1',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, change, changeState, duplicate, shown } = useCampaigns(
        campaignsCollection,
        args.records,
        campaignsRules,
        campaignSavedViews,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            if (action.type === 'run' && action.action === 'pause')
              change(action.ids, (record) => ({ ...record, status: 'paused' }))
            if (action.type === 'run' && action.action === 'duplicate')
              duplicate(action.ids)
            apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, details) => {
            changeState(next, details)
            onStateChange?.(next, details)
          }}
        />
      )
    },
  })

/** For the campaigns of one ad account, each with its ad sets and its ads under it. */
export const Campaigns2 = meta
  .type<{ args: CollectionProps<typeof adsCollection> }>()
  .story({
    args: {
      definition: adsCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: adsParts,
      records: adCampaigns,
      savedViews: adSavedViews,
    },
    name: 'Campaigns2',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, change, changeState, duplicate, shown } = useCampaigns(
        adsCollection,
        args.records,
        adsRules,
        adSavedViews,
        ['m1', 'm1-1'],
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            if (action.type === 'run' && action.action === 'pause')
              change(action.ids, (record) => withAdStatus(record, 'paused'))
            if (action.type === 'run' && action.action === 'duplicate')
              duplicate(action.ids)
            if (action.type === 'move' && action.groupBy === 'status')
              change([action.id], (record) => withAdStatus(record, action.to))
            apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, details) => {
            changeState(next, details)
            onStateChange?.(next, details)
          }}
        />
      )
    },
  })

/** For the campaigns a business plans on any platform, with the leads and the contracts each one brought, opened in a preview at the side. */
export const Campaigns3 = meta
  .type<{ args: CollectionProps<typeof marketingCollection> }>()
  .story({
    args: {
      definition: marketingCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: marketingParts,
      records: marketingCampaigns,
      savedViews: marketingSavedViews,
    },
    name: 'Campaigns3',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, change, changeState, shown } = useCampaigns(
        marketingCollection,
        args.records,
        marketingRules,
        marketingSavedViews,
      )
      const [openId, setOpenId] = useState<string | null>(null)
      const opened = shown.records.find(({ id }) => id === openId)
      return (
        <>
          <Collection
            {...args}
            {...shown}
            onAction={(action) => {
              if (action.type === 'open') setOpenId(action.id)
              if (action.type === 'run' && action.action === 'open')
                setOpenId(action.ids[0] ?? null)
              if (action.type === 'run' && action.action === 'pause')
                change(action.ids, (record) => ({
                  ...record,
                  status: 'paused',
                }))
              if (action.type === 'run' && action.action === 'archive')
                change(action.ids, (record) => ({
                  ...record,
                  status: 'archived',
                }))
              else apply(action)
              onAction?.(action)
            }}
            onStateChange={(next, details) => {
              changeState(next, details)
              onStateChange?.(next, details)
            }}
          />
          {opened ? (
            <RecordPreviewView
              icons={campaignPreviewIcons}
              locale="pt-BR"
              onOpenChange={(open) => setOpenId(open ? opened.id : null)}
              open
              schema={campaignPreviewSchema}
              timeZone="America/Sao_Paulo"
              title={opened.name}
              value={campaignPreviewValue(opened)}
            />
          ) : null}
        </>
      )
    },
  })
