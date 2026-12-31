import { formatDate } from '@tc96/core/helpers/date'
import { resolveInitials } from '@tc96/core/helpers/initials'
import {
  Collection,
  type CollectionCellProps,
  type CollectionStateOf,
  DateProperty,
  defineCollectionParts,
  initialCollectionState,
  ProgressRing,
  SelectProperty,
} from '@tc96/patterns'
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@tc96/primitives/avatar'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { avatarUrl } from '../../../test-utils/avatar-url.ts'
import { pageOfRecords } from '../shared/collection-records.ts'
import {
  runtimeCatalogs,
  runtimes,
  runtimesCollection,
  runtimesRules,
  runtimeStatusOptions,
} from './fixtures/runtimes.ts'

type RuntimeCell = CollectionCellProps<typeof runtimesCollection>

function KindCell({ catalogs, record }: RuntimeCell) {
  const kind = catalogs.kinds?.find(({ id }) => id === record.kind)
  return (
    <Text foreground="inherit" leading="none" size="sm" truncate>
      {kind?.label}
    </Text>
  )
}

function StatusCell({ labels, record }: RuntimeCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.status}
      options={runtimeStatusOptions}
      value={record.status}
      variant="plain"
    />
  )
}

function AgentsCell({ record, texts }: RuntimeCell) {
  const shown = record.agents.slice(0, 3)
  const hidden = record.agents.slice(3)
  if (shown.length === 0)
    return (
      <Text foreground="muted" leading="none" size="sm">
        {texts.noAgents}
      </Text>
    )
  return (
    <AvatarGroup
      aria-label={texts.agentsOf.replace('{label}', record.name)}
      role="group"
      size="sm"
    >
      {shown.map((agent) => (
        <Avatar
          aria-label={agent.label}
          key={agent.id}
          role="img"
          title={agent.label}
        >
          <AvatarImage alt="" src={avatarUrl(agent.label)} />
          <AvatarFallback>{resolveInitials(agent)}</AvatarFallback>
        </Avatar>
      ))}
      {hidden.length ? (
        <AvatarGroupCount
          aria-label={hidden.map(({ label }) => label).join(', ')}
          role="img"
        >
          +{hidden.length}
        </AvatarGroupCount>
      ) : null}
    </AvatarGroup>
  )
}

function TasksCell({ record, texts }: RuntimeCell) {
  const { atLimit, concurrency, load, runningTasks } = record
  return (
    <Stack align="center" direction="row">
      <ProgressRing className="size-6" ratio={load} strokeWidth={14} />
      <span
        aria-hidden="true"
        className={cn(
          'tabular-nums',
          atLimit && 'font-medium text-warning-foreground',
        )}
      >
        {runningTasks} / {concurrency}
      </span>
      <span className="sr-only">
        {(atLimit ? texts.tasksAtLimit : texts.tasksRunning)
          .replace('{running}', String(runningTasks))
          .replace('{limit}', String(concurrency))}
      </span>
    </Stack>
  )
}

function HeartbeatCell({
  labels,
  locale,
  record,
  texts,
  timeZone,
}: RuntimeCell) {
  const { heartbeatAt } = record
  return (
    <DateProperty
      ariaLabel={labels.columns.heartbeat}
      displayLabel={
        heartbeatAt
          ? formatDate(new Date(heartbeatAt), 'dayTime', { locale, timeZone })
          : undefined
      }
      labels={{ fallback: texts.noHeartbeat }}
      locale={locale}
      timeZone={timeZone}
      value={heartbeatAt}
      variant="plain"
    />
  )
}

const runtimesParts = defineCollectionParts(runtimesCollection, {
  cells: {
    agents: AgentsCell,
    heartbeat: HeartbeatCell,
    host: ({ record }) => (
      <Text family="mono" foreground="muted" leading="none" size="sm" truncate>
        {record.host}
      </Text>
    ),
    kind: KindCell,
    name: ({ record }) => (
      <Text
        foreground="inherit"
        leading="none"
        size="sm"
        truncate
        weight="medium"
      >
        {record.name}
      </Text>
    ),
    status: StatusCell,
    tasks: TasksCell,
    version: ({ record }) => (
      <Text
        className="tabular-nums"
        foreground="inherit"
        leading="none"
        size="sm"
        truncate
      >
        {record.version}
      </Text>
    ),
  },
  icons: { kind: propertyIcons.type, status: propertyIcons.status },
})

/** The machines and sandboxes where agents execute, as a table with the running tasks of each one against its limit. */
const meta = preview.meta({
  args: {
    catalogs: runtimeCatalogs,
    definition: runtimesCollection,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    parts: runtimesParts,
    records: runtimes,
  },
  component: Collection<typeof runtimesCollection>,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Data/Runtimes',
})

/** For who keeps the machines of the agents running: which ones answer, which are at their limit, with restart and remove in the menu of each row. */
export const Runtimes1 = meta.story({
  name: 'Runtimes1',
  parameters: { docs: { source: { inlineLimit: 700 } } },
  render: function Render({ onAction, onStateChange, ...args }) {
    const [state, setState] = useState<
      CollectionStateOf<typeof runtimesCollection>
    >(() => initialCollectionState(runtimesCollection))
    const [records, setRecords] = useState(args.records)
    const shown = pageOfRecords(records, state, runtimesRules)
    return (
      <Collection
        {...args}
        onAction={(action) => {
          if (action.type === 'run' && action.action === 'remove')
            setRecords((current) =>
              current.filter(({ id }) => !action.ids.includes(id)),
            )
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          setState(next)
          onStateChange?.(next, change)
        }}
        pageCount={shown.pageCount}
        records={shown.records}
        state={{ ...state, page: shown.page }}
        total={shown.total}
      />
    )
  },
})
