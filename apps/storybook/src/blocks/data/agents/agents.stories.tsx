import {
  ArchiveIcon,
  ChatCircleIcon,
  HardDrivesIcon,
  PauseIcon,
  RobotIcon,
  UserIcon,
  UsersIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  type CollectionRecordProps,
  DateProperty,
  defineCollectionParts,
  initialCollectionState,
  PersonProperty,
  ProgressRing,
  SelectProperty,
  CollectionListRow,
  DataListRowField,
} from '@tc96/patterns'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { type ComponentType, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { avatarUrl } from '../../../test-utils/avatar-url.ts'
import {
  applyRecordsAction,
  type CollectionRules,
  pageOfRecords,
} from '../shared/collection-records.ts'
import { agentStatusOptions } from './fixtures/agents.ts'
import {
  agentCatalogs,
  agents,
  agents1Collection,
  agents1Rules,
} from './fixtures/agents-1.ts'
import {
  agents2Collection,
  agents2Rules,
  myAgentCounts,
  myAgents,
} from './fixtures/agents-2.ts'

type AgentCell = CollectionCellProps<typeof agents1Collection>

function AgentNameCell({ record }: AgentCell) {
  return (
    <Stack align="center" className="min-w-0" direction="row" gap="3">
      <Avatar aria-hidden="true">
        <AvatarImage alt="" src={avatarUrl(record.name)} />
        <AvatarFallback>{getInitials(record.name)}</AvatarFallback>
      </Avatar>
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
        <Text foreground="muted" leading="none" size="sm" truncate>
          {record.description}
        </Text>
      </Stack>
    </Stack>
  )
}

function AgentStatusCell({ labels, record }: AgentCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.status}
      options={agentStatusOptions}
      value={record.status}
      variant="plain"
    />
  )
}

function AgentOwnerCell({ labels, record }: AgentCell) {
  const { id, imageUrl, label } = record.owner
  return (
    <PersonProperty
      ariaLabel={labels.columns.owner}
      options={[{ imageUrl, label, value: id }]}
      value={id}
      variant="plain"
    />
  )
}

function AgentLastRunCell({
  labels,
  locale,
  record,
  texts,
  timeZone,
}: AgentCell) {
  if (record.lastRunAt === null)
    return (
      <Text foreground="muted" leading="none" size="sm">
        {texts.noRuns}
      </Text>
    )
  return (
    <DateProperty
      ariaLabel={labels.columns.lastRun}
      displayLabel={formatDate(new Date(record.lastRunAt), 'dayTime', {
        locale,
        timeZone,
      })}
      locale={locale}
      timeZone={timeZone}
      value={record.lastRunAt}
      variant="plain"
    />
  )
}

function AgentSuccessRateCell({ locale, record, texts }: AgentCell) {
  if (record.successRate === null)
    return (
      <Text foreground="muted" leading="none" size="sm">
        <span aria-hidden="true">—</span>
        <span className="sr-only">{texts.noRuns}</span>
      </Text>
    )
  return (
    <Stack align="center" direction="row">
      <ProgressRing
        className="size-6"
        ratio={record.successRate}
        strokeWidth={14}
      />
      <Text
        className="tabular-nums"
        foreground="inherit"
        leading="none"
        size="sm"
      >
        {formatAmount(record.successRate, {
          locale,
          maximumFractionDigits: 0,
          style: 'percent',
        })}
      </Text>
    </Stack>
  )
}

const agents1Parts = defineCollectionParts(agents1Collection, {
  cells: {
    agent: AgentNameCell,
    lastRun: AgentLastRunCell,
    model: ({ record }) => (
      <Text foreground="inherit" leading="none" size="sm" truncate>
        {record.model}
      </Text>
    ),
    owner: AgentOwnerCell,
    runtime: ({ record }) => (
      <Text foreground="inherit" leading="none" size="sm" truncate>
        {record.runtime.label}
      </Text>
    ),
    status: AgentStatusCell,
    successRate: AgentSuccessRateCell,
    team: ({ record }) => (
      <Text foreground="inherit" leading="none" size="sm" truncate>
        {record.team.label}
      </Text>
    ),
  },
  icons: {
    archive: ArchiveIcon,
    owner: propertyIcons.person,
    pause: PauseIcon,
    runtime: HardDrivesIcon,
    status: propertyIcons.status,
    team: UsersThreeIcon,
  },
})

type MyAgentCell = CollectionCellProps<typeof agents2Collection>

function MyAgentStatusCell({
  labels,
  record,
}: Pick<MyAgentCell, 'labels' | 'record'>) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.status}
      options={agentStatusOptions}
      value={record.status}
      variant="plain"
    />
  )
}

function MyAgentModelCell({ record }: Pick<MyAgentCell, 'record'>) {
  return (
    <Text foreground="muted" size="sm" truncate>
      {record.model}
    </Text>
  )
}

function MyAgentLastConversationCell({
  locale,
  record,
  texts,
  timeZone,
}: Pick<MyAgentCell, 'locale' | 'record' | 'texts' | 'timeZone'>) {
  const { lastConversationAt } = record
  return (
    <Text foreground="muted" size="sm" truncate>
      {lastConversationAt
        ? texts.lastConversation.replace(
            '{date}',
            formatDate(new Date(lastConversationAt), 'date', {
              locale,
              timeZone,
            }),
          )
        : texts.noConversation}
    </Text>
  )
}

function StartConversation({
  iconOnly = false,
  record,
  report,
  texts,
}: Pick<
  CollectionRecordProps<typeof agents2Collection>,
  'record' | 'report' | 'texts'
> & { iconOnly?: boolean }) {
  return (
    <Button
      aria-label={texts.startConversationWith.replace('{label}', record.name)}
      onClick={() =>
        report({
          event: 'startConversation',
          payload: record.id,
          type: 'event',
        })
      }
      size={iconOnly ? 'icon-sm' : 'sm'}
      variant="outline"
    >
      <ChatCircleIcon aria-hidden="true" />
      {iconOnly ? null : (
        <span className="max-sm:hidden">{texts.startConversation}</span>
      )}
    </Button>
  )
}

function MyAgentRow(props: CollectionRecordProps<typeof agents2Collection>) {
  const { fields, record } = props
  return (
    <CollectionListRow
      {...props}
      fields={
        <>
          <DataListRowField always>
            <StartConversation {...props} iconOnly />
          </DataListRowField>
          {fields}
        </>
      }
      leading={
        <Avatar aria-hidden="true" size="sm">
          <AvatarImage alt="" src={avatarUrl(record.name)} />
          <AvatarFallback>{getInitials(record.name)}</AvatarFallback>
        </Avatar>
      }
    />
  )
}

function MyAgentCard({
  labels,
  locale,
  marks,
  record,
  report,
  rowMenu,
  texts,
  timeZone,
}: CollectionRecordProps<typeof agents2Collection>) {
  const { name, sharedBy } = record
  return (
    <Card
      className="h-full min-h-52"
      density="compact"
      render={<article aria-label={name} />}
    >
      <CardHeader>
        <Stack align="center" className="min-w-0" direction="row" gap="3">
          <Avatar aria-hidden="true" size="lg">
            <AvatarImage alt="" src={avatarUrl(name)} />
            <AvatarFallback>{getInitials(name)}</AvatarFallback>
          </Avatar>
          <Stack className="min-w-0" gap="1">
            <CardTitle
              className="flex min-w-0 items-center gap-1.5 text-sm leading-5"
              render={(heading) => <h3 {...heading} />}
            >
              <button
                aria-label={texts.openRecord.replace('{label}', name)}
                className="min-w-0 truncate rounded-sm text-start outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => report({ id: record.id, type: 'open' })}
                type="button"
              >
                {name}
              </button>
              {marks}
            </CardTitle>
            <CardDescription className="truncate">
              {sharedBy
                ? texts.sharedBy.replace('{name}', sharedBy.label)
                : texts.createdByMe}
            </CardDescription>
          </Stack>
        </Stack>
        <CardAction>{rowMenu}</CardAction>
      </CardHeader>
      <CardPanel className="grid content-start gap-3">
        <Text className="line-clamp-2" render={<p />} size="sm">
          {record.description}
        </Text>
        <Stack
          align="center"
          className="min-w-0"
          direction="row"
          gap="1"
          render={<p />}
        >
          <MyAgentModelCell record={record} />
          <Text aria-hidden="true" foreground="muted" size="sm">
            ·
          </Text>
          <MyAgentLastConversationCell
            locale={locale}
            record={record}
            texts={texts}
            timeZone={timeZone}
          />
        </Stack>
      </CardPanel>
      <CardFooter className="flex-wrap justify-between gap-3">
        <MyAgentStatusCell labels={labels} record={record} />
        <StartConversation record={record} report={report} texts={texts} />
      </CardFooter>
    </Card>
  )
}

const agents2Parts = defineCollectionParts(agents2Collection, {
  cells: {
    agent: ({ marks, record }) => (
      <Stack align="center" className="min-w-0" direction="row">
        <Text foreground="inherit" size="sm" truncate weight="medium">
          {record.name}
        </Text>
        {marks}
      </Stack>
    ),
    lastConversation: MyAgentLastConversationCell,
    model: MyAgentModelCell,
    status: MyAgentStatusCell,
  },
  icons: {
    all: RobotIcon,
    created: UserIcon,
    shared: UsersIcon,
    status: propertyIcons.status,
  },
  records: { gallery: MyAgentCard, list: MyAgentRow },
})

function useAgentRecords<
  D extends CollectionDefinition,
  TRecord extends { readonly id: string },
>(definition: D, sample: readonly TRecord[], rules: CollectionRules<TRecord>) {
  const [state, setState] = useState(() => initialCollectionState(definition))
  const [records, setRecords] = useState(sample)
  const { page, ...shown } = pageOfRecords(records, state, rules)
  return {
    apply: (action: object) =>
      setRecords((current) => applyRecordsAction(current, action, rules)),
    setRecords,
    setState,
    shown: { ...shown, state: { ...state, page } },
  }
}

/** The AI agents of a workspace: every one in a table for who administers them, and those a person can talk to in a gallery. */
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
    docs: { source: { inlineLimit: 800 } },
    layout: 'padded',
  },
  title: 'Blocks/Data/Agents',
})

/** For who administers the agents of a workspace: where each one runs, who answers for it and how often it succeeds, with pause and archive on the selected ones. */
export const Agents1 = meta
  .type<{ args: CollectionProps<typeof agents1Collection> }>()
  .story({
    args: {
      catalogs: agentCatalogs,
      definition: agents1Collection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: agents1Parts,
      records: agents,
    },
    name: 'Agents1',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setRecords, setState, shown } = useAgentRecords(
        agents1Collection,
        args.records,
        agents1Rules,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            if (action.type === 'run' && action.action === 'pause')
              setRecords((current) =>
                current.map((agent) =>
                  action.ids.includes(agent.id)
                    ? { ...agent, pausable: false, status: 'paused' }
                    : agent,
                ),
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

/** For a person choosing which agent to talk to, among those they created and those shared with them, with the pinned ones first. */
export const Agents2 = meta
  .type<{ args: CollectionProps<typeof agents2Collection> }>()
  .story({
    args: {
      counts: myAgentCounts,
      definition: agents2Collection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: agents2Parts,
      records: myAgents,
    },
    name: 'Agents2',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useAgentRecords(
        agents2Collection,
        args.records,
        agents2Rules,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            apply(action)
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
