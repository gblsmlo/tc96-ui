import {
  ArrowRightIcon,
  ArrowsInSimpleIcon,
  ArrowsOutSimpleIcon,
  DownloadSimpleIcon,
  HeartbeatIcon,
  TrendDownIcon,
  TrendUpIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import {
  Amount,
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  CollectionSearchField,
  type CollectionSlotProps,
  type CollectionTableGroupProps,
  DateProperty,
  defineCollectionParts,
  initialCollectionState,
  SelectProperty,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { cn } from '@tc96/utils'
import { type ComponentType, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { avatarUrl } from '../../../test-utils/avatar-url.ts'
import {
  applyRecordsAction,
  pageOfRecords,
} from '../shared/collection-records.ts'
import {
  renewalOwners,
  renewalRiskOptions,
  renewals,
  renewalSavedViews,
  renewalsCollection,
  renewalsRules,
  renewalStageOptions,
  renewalStages,
} from './fixtures/revenue-1.ts'
import {
  accountHealthOptions,
  accounts,
  accountsCollection,
  accountsRules,
  regions,
  type RegionTotal,
  regionTotals,
} from './fixtures/revenue-2.ts'

const wholeReais = { currency: 'BRL', maximumFractionDigits: 0 } as const
const wholePercent = { maximumFractionDigits: 0, style: 'percent' } as const

const dayText = (day: string, locale: string) =>
  formatDate(parseDayOrInstant(day) ?? new Date(day), 'date', { locale })

type RenewalCell = CollectionCellProps<typeof renewalsCollection>

const urgencyTones = {
  critical: 'text-destructive-foreground',
  later: 'text-foreground',
  soon: 'text-warning-foreground',
}

const healthBars = {
  'at-risk': 'bg-destructive',
  healthy: 'bg-success',
  watchlist: 'bg-warning',
}

function RenewalAccountCell({ catalogs, record, texts }: RenewalCell) {
  const owner = catalogs.owners?.find(({ id }) => id === record.ownerId)
  return (
    <Stack align="center" className="min-w-0" direction="row" gap="3">
      <IconFrame shape="rounded" size="sm">
        <Text aria-hidden="true" leading="none" size="sm" weight="semibold">
          {getInitials(record.name).slice(0, 1)}
        </Text>
      </IconFrame>
      <Stack className="min-w-0 gap-0.5" gap="0">
        <Text
          foreground="inherit"
          leading="none"
          size="sm"
          truncate
          weight="medium"
        >
          {record.name}
        </Text>
        {owner ? (
          <Stack
            align="center"
            className="min-w-0 gap-1.5"
            direction="row"
            gap="0"
          >
            <Avatar aria-hidden="true" size="sm">
              <AvatarImage alt="" src={owner.imageUrl} />
              <AvatarFallback>{getInitials(owner.label)}</AvatarFallback>
            </Avatar>
            <Text foreground="muted" leading="none" size="sm" truncate>
              {owner.label}
            </Text>
            <Text
              aria-hidden="true"
              foreground="muted"
              leading="none"
              size="sm"
            >
              ·
            </Text>
            <Text foreground="muted" leading="none" size="sm" truncate>
              {texts.segments[record.segment]}
            </Text>
          </Stack>
        ) : null}
      </Stack>
    </Stack>
  )
}

function RenewalDateCell({ locale, record, texts }: RenewalCell) {
  const { dueInDays, renewalDate, urgency } = record
  const template = texts.due[urgency === 'later' ? 'later' : 'soon']
  return (
    <Stack className="min-w-0 gap-0.5" gap="0">
      <span
        className={cn(
          'truncate font-medium in-data-[state=selected]:text-foreground',
          urgencyTones[urgency],
        )}
      >
        {template.replace('{days}', String(dueInDays))}
      </span>
      <Text
        className="tabular-nums"
        foreground="muted"
        leading="none"
        size="sm"
        truncate
      >
        {dayText(renewalDate, locale)}
      </Text>
    </Stack>
  )
}

function RenewalArrCell({ locale, record, texts }: RenewalCell) {
  const format = { ...wholeReais, locale }
  return (
    <Stack className="min-w-0 gap-0.5" gap="0">
      <Amount className="font-medium" format={format} value={record.arr} />
      <span
        className={cn(
          'truncate tabular-nums',
          record.upside > 0
            ? 'text-success-foreground in-data-[state=selected]:text-foreground'
            : 'text-muted-foreground',
        )}
      >
        {texts.upside.replace('{amount}', formatAmount(record.upside, format))}
      </span>
    </Stack>
  )
}

function RenewalHealthCell({ locale, record, texts }: RenewalCell) {
  const { health, healthLevel } = record
  const level = texts.health[healthLevel]
  const percent = formatAmount(health, { ...wholePercent, locale })
  return (
    <Stack className="min-w-0" gap="1">
      <Stack align="center" aria-hidden="true" direction="row">
        <span className="block h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-muted">
          <span
            className={cn('block h-full rounded-full', healthBars[healthLevel])}
            style={{ width: `${health * 100}%` }}
          />
        </span>
        <Text
          className="tabular-nums"
          foreground="muted"
          leading="none"
          size="sm"
        >
          {percent}
        </Text>
      </Stack>
      <Text aria-hidden="true" foreground="muted" leading="none" size="sm">
        {level}
      </Text>
      <span className="sr-only">
        {texts.healthScore
          .replace('{percent}', percent)
          .replace('{level}', level)}
      </span>
    </Stack>
  )
}

const renewalsParts = defineCollectionParts(renewalsCollection, {
  cells: {
    account: RenewalAccountCell,
    arr: RenewalArrCell,
    health: RenewalHealthCell,
    renewal: RenewalDateCell,
    risk: ({ labels, record }: RenewalCell) => (
      <SelectProperty
        ariaLabel={labels.columns.risk}
        options={renewalRiskOptions}
        value={record.risk}
        variant="plain"
      />
    ),
    stage: ({ labels, record }: RenewalCell) => (
      <SelectProperty
        ariaLabel={labels.columns.stage}
        options={renewalStageOptions}
        value={record.stage}
        variant="plain"
      />
    ),
  },
  icons: { assignOwner: UserPlusIcon, moveStage: ArrowRightIcon },
})

interface RegionOptions {
  readonly search: string
  readonly totals: readonly RegionTotal[]
}

type AccountCell = CollectionCellProps<typeof accountsCollection, RegionOptions>

function Nrr({
  locale,
  texts,
  trend,
  value,
}: Readonly<
  Pick<AccountCell, 'locale' | 'texts'> & {
    trend: RegionTotal['nrrTrend']
    value: number
  }
>) {
  const Icon = trend === 'down' ? TrendDownIcon : TrendUpIcon
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1',
        trend === 'down'
          ? 'text-destructive-foreground'
          : 'text-success-foreground',
      )}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      <span className="sr-only">
        {trend === 'down' ? texts.nrrDown : texts.nrrUp}
      </span>
      <Amount format={{ ...wholePercent, locale }} value={value} />
    </span>
  )
}

function RegionTotalCell({
  column,
  group,
  locale,
  options,
  texts,
}: CollectionTableGroupProps<typeof accountsCollection, RegionOptions>) {
  const total = options.totals.find(({ id }) => id === group.value)
  if (!total) return null
  if (column === 'owner')
    return (
      <Text foreground="muted" leading="none" size="sm" truncate>
        {total.description}
      </Text>
    )
  if (column === 'arr')
    return (
      <Amount
        className="font-semibold"
        format={{ ...wholeReais, locale }}
        value={total.arr}
      />
    )
  if (column === 'nrr')
    return (
      <Nrr
        locale={locale}
        texts={texts}
        trend={total.nrrTrend}
        value={total.nrr}
      />
    )
  if (column === 'renewal')
    return (
      <Text className="tabular-nums" foreground="inherit" size="sm">
        {texts.nextRenewal.replace(
          '{date}',
          dayText(total.nextRenewal, locale),
        )}
      </Text>
    )
  return null
}

function RegionActions({
  options,
  report,
  state,
  texts,
}: CollectionSlotProps<typeof accountsCollection, RegionOptions>) {
  const ids = options.totals.map(({ id }) => id)
  const collapsed =
    ids.length > 0 && ids.every((id) => state.collapsedGroupIds.includes(id))
  const ToggleIcon = collapsed ? ArrowsOutSimpleIcon : ArrowsInSimpleIcon
  return (
    <>
      {state.groupBy === null ? null : (
        <ToolbarButton
          onClick={() =>
            report({
              event: 'collapseGroups',
              payload: collapsed ? [] : ids,
              type: 'event',
            })
          }
          render={<Button variant="outline" />}
        >
          <ToggleIcon aria-hidden="true" />
          {collapsed ? texts.expandAll : texts.collapseAll}
        </ToolbarButton>
      )}
      <ToolbarButton
        onClick={() =>
          report({ event: 'export', payload: null, type: 'event' })
        }
        render={<Button variant="outline" />}
      >
        <DownloadSimpleIcon aria-hidden="true" />
        {texts.export}
      </ToolbarButton>
    </>
  )
}

const accountsParts = defineCollectionParts<
  typeof accountsCollection,
  RegionOptions
>(accountsCollection, {
  cells: {
    account: ({ record }) => (
      <Stack align="center" className="min-w-0" direction="row" gap="3">
        <IconFrame
          className="font-semibold"
          color={record.color}
          shape="rounded"
          size="sm"
        >
          {getInitials(record.name)}
        </IconFrame>
        <Text
          foreground="inherit"
          leading="none"
          size="sm"
          truncate
          weight="medium"
        >
          {record.name}
        </Text>
      </Stack>
    ),
    arr: ({ locale, record }) => (
      <Amount
        className="font-medium"
        format={{ ...wholeReais, locale }}
        value={record.arr}
      />
    ),
    health: ({ labels, record }) => (
      <SelectProperty
        ariaLabel={labels.columns.health}
        options={accountHealthOptions}
        value={record.health}
        variant="plain"
      />
    ),
    nrr: ({ locale, record, texts }) => (
      <Nrr
        locale={locale}
        texts={texts}
        trend={record.nrrTrend}
        value={record.nrr}
      />
    ),
    owner: ({ record }) => (
      <Stack align="center" className="min-w-0" direction="row">
        <Avatar size="sm">
          <AvatarImage alt="" src={avatarUrl(record.owner)} />
          <AvatarFallback>{getInitials(record.owner)}</AvatarFallback>
        </Avatar>
        <Text foreground="inherit" leading="none" size="sm" truncate>
          {record.owner}
        </Text>
      </Stack>
    ),
    renewal: ({ labels, locale, record }) => (
      <DateProperty
        ariaLabel={labels.columns.renewal}
        displayLabel={dayText(record.renewal, locale)}
        locale={locale}
        value={record.renewal}
        variant="plain"
      />
    ),
  },
  icons: { health: HeartbeatIcon },
  options: { search: '', totals: regionTotals(accounts) },
  slots: {
    tableGroup: RegionTotalCell,
    toolbarEnd: RegionActions,
    toolbarStart: ({ options, report, texts }) => (
      <CollectionSearchField
        label={texts.search}
        onCommit={(payload) =>
          report({ event: 'search', payload, type: 'event' })
        }
        placeholder={texts.search}
        value={options.search}
      />
    ),
  },
})

/** The recurring revenue of a company: the renewals that are coming and the accounts of each region. */
const meta = preview.meta({
  component: Collection as ComponentType<{ locale?: string }>,
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 800 } },
    layout: 'padded',
  },
  title: 'Blocks/Data/Revenue',
})

/** For the contracts about to renew, reviewed by date, value, health and risk. */
export const Revenue1 = meta
  .type<{ args: CollectionProps<typeof renewalsCollection> }>()
  .story({
    args: {
      catalogs: { owners: renewalOwners, stages: renewalStages },
      definition: renewalsCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: renewalsParts,
      records: renewals,
      savedViews: renewalSavedViews,
    },
    name: 'Revenue1',
    render: function Render({ onAction, onStateChange, ...args }) {
      const [state, setState] = useState(() =>
        initialCollectionState(renewalsCollection),
      )
      const [records, setRecords] = useState(args.records)
      const { page, ...shown } = pageOfRecords(records, state, renewalsRules)
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            setRecords((current) =>
              applyRecordsAction(current, action, renewalsRules),
            )
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            const view = renewalSavedViews.find(
              ({ id }) =>
                change.type === 'savedView' && id === change.savedViewId,
            )
            setState(
              view
                ? {
                    ...initialCollectionState(renewalsCollection),
                    ...view.settings,
                    savedViewId: view.id,
                  }
                : next,
            )
            onStateChange?.(next, change)
          }}
          state={{ ...state, page }}
        />
      )
    },
  })

/** For the accounts of a company grouped by region, with the revenue, the retention and the next renewal of each region. */
export const Revenue2 = meta
  .type<{ args: CollectionProps<typeof accountsCollection, RegionOptions> }>()
  .story({
    args: {
      catalogs: { regions },
      definition: accountsCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: accountsParts,
      records: accounts,
    },
    name: 'Revenue2',
    render: function Render({ onAction, onStateChange, ...args }) {
      const [state, setState] = useState(() =>
        initialCollectionState(accountsCollection),
      )
      const [search, setSearch] = useState('')
      const { page, ...shown } = pageOfRecords(args.records, state, {
        ...accountsRules,
        search,
      })
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            if (action.type === 'event' && action.event === 'search')
              setSearch(action.payload)
            if (action.type === 'event' && action.event === 'collapseGroups')
              setState({ ...state, collapsedGroupIds: action.payload })
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            setState(next)
            onStateChange?.(next, change)
          }}
          parts={{
            ...accountsParts,
            options: { search, totals: regionTotals(shown.records) },
          }}
          state={{ ...state, page }}
        />
      )
    },
  })
