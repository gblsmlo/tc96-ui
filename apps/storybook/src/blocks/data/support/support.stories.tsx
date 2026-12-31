import {
  CheckIcon,
  DownloadSimpleIcon,
  FunnelSimpleIcon,
  type Icon,
  LightningIcon,
  PulseIcon,
  StackIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  CollectionSearchField,
  type CollectionSlotProps,
  defineCollectionParts,
  initialCollectionState,
  SelectProperty,
} from '@tc96/patterns'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Stack } from '@tc96/primitives/stack'
import { Switch } from '@tc96/primitives/switch'
import { Text } from '@tc96/primitives/text'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { cn } from '@tc96/utils'
import { type ComponentType, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  applyRecordsAction,
  type CollectionRules,
  pageOfRecords,
} from '../shared/collection-records.ts'
import {
  ticketCatalogs,
  ticketMatches,
  ticketPriorityOptions,
  ticketQueueOptions,
  tickets,
  ticketsCollection,
  ticketsRules,
  ticketStatusOptions,
} from './fixtures/support-1.ts'
import {
  moveRule,
  routing,
  routingCollection,
  routingRules,
} from './fixtures/support-2.ts'

interface TicketOptions {
  readonly search: string
}

type TicketCell = CollectionCellProps<typeof ticketsCollection, TicketOptions>
type TicketSlot = CollectionSlotProps<typeof ticketsCollection, TicketOptions>

const slaTones = {
  breached:
    'text-destructive-foreground in-data-[state=selected]:text-foreground',
  closed: 'text-muted-foreground in-data-[state=selected]:text-foreground',
  healthy: 'text-success-foreground in-data-[state=selected]:text-foreground',
  warning: 'text-warning-foreground in-data-[state=selected]:text-foreground',
}

function TitleCell({ record }: TicketCell) {
  return (
    <Stack className="min-w-0 gap-0.5" gap="0">
      <Text
        foreground="inherit"
        leading="none"
        size="sm"
        truncate
        weight="medium"
      >
        {record.title}
      </Text>
      <Stack align="center" className="gap-1.5" direction="row" gap="0">
        <Text
          className="tabular-nums"
          foreground="muted"
          leading="none"
          size="sm"
        >
          {record.code}
        </Text>
        <Text aria-hidden="true" foreground="muted" leading="none" size="sm">
          ·
        </Text>
        <Text foreground="muted" leading="none" size="sm" truncate>
          {record.opened}
        </Text>
      </Stack>
    </Stack>
  )
}

function RequesterCell({ record }: TicketCell) {
  const { company, imageUrl, name } = record.requester
  return (
    <Stack align="center" className="min-w-0 gap-2.5" direction="row" gap="0">
      <Avatar>
        <AvatarImage alt="" src={imageUrl} />
        <AvatarFallback>{getInitials(name)}</AvatarFallback>
      </Avatar>
      <Stack className="min-w-0 gap-0.5" gap="0">
        <Text
          foreground="inherit"
          leading="none"
          size="sm"
          truncate
          weight="medium"
        >
          {name}
        </Text>
        <Text foreground="muted" leading="none" size="sm" truncate>
          {company}
        </Text>
      </Stack>
    </Stack>
  )
}

function QueueCell({ labels, record }: TicketCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.queue}
      options={ticketQueueOptions}
      value={record.queue}
      variant="plain"
    />
  )
}

function PriorityCell({ labels, record }: TicketCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.priority}
      options={ticketPriorityOptions}
      value={record.priority}
      variant="plain"
    />
  )
}

function SlaCell({ record: { sla } }: TicketCell) {
  return (
    <Stack className="min-w-0 gap-0.5" gap="0">
      <span className={cn('truncate font-medium', slaTones[sla.tone])}>
        {sla.label}
      </span>
      <Text foreground="muted" leading="none" size="sm" truncate>
        {sla.caption}
      </Text>
    </Stack>
  )
}

function StatusCell({ labels, record }: TicketCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.status}
      options={ticketStatusOptions}
      value={record.status}
      variant="plain"
    />
  )
}

function TicketSearch({ options, report, texts }: TicketSlot) {
  return (
    <CollectionSearchField
      label={texts.search}
      onCommit={(payload) =>
        report({ event: 'search', payload, type: 'event' })
      }
      placeholder={texts.search}
      value={options.search}
    />
  )
}

function TicketExport({ report, texts }: TicketSlot) {
  return (
    <ToolbarButton
      onClick={() => report({ event: 'export', payload: null, type: 'event' })}
      render={<Button variant="outline" />}
    >
      <DownloadSimpleIcon aria-hidden="true" />
      {texts.export}
    </ToolbarButton>
  )
}

const ticketsParts = defineCollectionParts<
  typeof ticketsCollection,
  TicketOptions
>(ticketsCollection, {
  cells: {
    priority: PriorityCell,
    queue: QueueCell,
    requester: RequesterCell,
    sla: SlaCell,
    status: StatusCell,
    ticket: TitleCell,
  },
  icons: {
    assignOwner: UserPlusIcon,
    queue: StackIcon,
    status: FunnelSimpleIcon,
    updateStatus: CheckIcon,
  },
  options: { search: '' },
  slots: { toolbarEnd: TicketExport, toolbarStart: TicketSearch },
})

type RuleCell = CollectionCellProps<typeof routingCollection>

const ruleTone = ({ enabled }: RuleCell['record']) =>
  enabled ? 'base' : 'muted'

function RuleNameCell({ record }: RuleCell) {
  const { icon: RuleIcon } = record
  return (
    <Stack align="center" className="min-w-0" direction="row" gap="3">
      <IconFrame shape="rounded" size="sm">
        <RuleIcon aria-hidden="true" />
      </IconFrame>
      <Stack className="min-w-0 gap-0.5" gap="0">
        <Text
          foreground={ruleTone(record)}
          leading="none"
          size="sm"
          truncate
          weight="medium"
        >
          {record.name}
        </Text>
        <Text foreground="muted" leading="none" size="sm" truncate>
          {record.description}
        </Text>
      </Stack>
    </Stack>
  )
}

function Clause({
  icon: ClauseIcon,
  record,
  text,
}: Pick<RuleCell, 'record'> & { icon: Icon; text: string }) {
  return (
    <Text
      foreground={ruleTone(record)}
      leading="none"
      render={
        <Stack
          align="center"
          className="min-w-0 gap-1.5"
          direction="row"
          gap="0"
        />
      }
      size="sm"
    >
      <ClauseIcon aria-hidden="true" className="size-4 shrink-0" />
      <span className="truncate">{text}</span>
    </Text>
  )
}

function MatchesCell({ record, texts }: RuleCell) {
  return (
    <Text
      foreground={ruleTone(record)}
      leading="none"
      render={
        <Stack align="center" className="gap-1.5" direction="row" gap="0" />
      }
      size="sm"
    >
      <PulseIcon aria-hidden="true" className="size-4 shrink-0" />
      <span aria-hidden="true" className="font-medium tabular-nums">
        {record.matches}
      </span>
      <Text aria-hidden="true" foreground="muted" leading="none" size="sm">
        {texts.period}
      </Text>
      <span className="sr-only">
        {texts.matchesIn.replace('{matches}', String(record.matches))}
      </span>
    </Text>
  )
}

function EnabledCell({ record, report, texts }: RuleCell) {
  return (
    <Switch
      aria-label={texts.enabledFor.replace('{label}', record.name)}
      checked={record.enabled}
      onCheckedChange={(value) =>
        report({ field: 'enabled', id: record.id, type: 'edit', value })
      }
    />
  )
}

const routingParts = defineCollectionParts(routingCollection, {
  cells: {
    condition: ({ record }) => (
      <Clause icon={FunnelSimpleIcon} record={record} text={record.condition} />
    ),
    effect: ({ record }) => (
      <Clause icon={LightningIcon} record={record} text={record.effect} />
    ),
    enabled: EnabledCell,
    matches: MatchesCell,
    rank: ({ record }) => (
      <Text
        className="tabular-nums"
        foreground={ruleTone(record)}
        leading="none"
        size="sm"
      >
        {record.position}
      </Text>
    ),
    rule: RuleNameCell,
    scope: ({ labels, record }) => (
      <SelectProperty
        ariaLabel={labels.columns.scope}
        options={[{ label: record.scope, value: record.scope }]}
        value={record.scope}
        variant="plain"
      />
    ),
  },
})

function useSupportRecords<
  D extends CollectionDefinition,
  TRecord extends { readonly id: string },
>(
  definition: D,
  sample: readonly TRecord[],
  rules: CollectionRules<TRecord>,
  matches: (record: TRecord) => boolean = () => true,
) {
  const [state, setState] = useState(() => initialCollectionState(definition))
  const [records, setRecords] = useState(sample)
  const { page, ...shown } = pageOfRecords(
    records.filter(matches),
    state,
    rules,
  )
  return {
    apply: (action: object) =>
      setRecords((current) => applyRecordsAction(current, action, rules)),
    setRecords,
    setState,
    shown: { ...shown, state: { ...state, page } },
  }
}

/** The work of a support team: the queue of tickets with their deadlines and the rules that route each new one. */
const meta = preview.meta({
  component: Collection as ComponentType<{ locale?: string }>,
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 900 } },
    layout: 'padded',
  },
  title: 'Blocks/Data/Support',
})

/** For who answers tickets by urgency: the time left of each one, its queue and its priority, with the owner and the status changed on many at a time. */
export const Support1 = meta
  .type<{ args: CollectionProps<typeof ticketsCollection, TicketOptions> }>()
  .story({
    args: {
      catalogs: ticketCatalogs,
      definition: ticketsCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: ticketsParts,
      records: tickets,
      savedViews: [],
    },
    name: 'Support1',
    render: function Render({ onAction, onStateChange, ...args }) {
      const [search, setSearch] = useState('')
      const { apply, setState, shown } = useSupportRecords(
        ticketsCollection,
        args.records,
        ticketsRules,
        (ticket) => ticketMatches(ticket, search),
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            if (action.type === 'event' && action.event === 'search') {
              setSearch(action.payload)
              setState((current) => ({ ...current, page: 1 }))
            } else apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            setState(next)
            onStateChange?.(next, change)
          }}
          parts={{ ...ticketsParts, options: { search } }}
        />
      )
    },
  })

/** For rules that run in order, where the first match wins: each one is dragged to its place and turned on or off in the row. */
export const Support2 = meta
  .type<{ args: CollectionProps<typeof routingCollection> }>()
  .story({
    args: {
      definition: routingCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: routingParts,
      records: routing,
    },
    name: 'Support2',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setRecords, setState, shown } = useSupportRecords(
        routingCollection,
        args.records,
        routingRules,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            if (action.type === 'reorder')
              setRecords((current) =>
                moveRule(current, action.id, action.overId),
              )
            else apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            setState(next)
            onStateChange?.(next, change)
          }}
        />
      )
    },
  })
