import {
  CalendarDotsIcon,
  GavelIcon,
  ListChecksIcon,
  PulseIcon,
} from '@phosphor-icons/react'
import {
  Collection,
  type CollectionCellProps,
  type CollectionStateOf,
  defineCollectionParts,
  initialCollectionState,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import { cn } from '@tc96/utils'
import { useId, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  applyRecordsAction,
  pageOfRecords,
} from '../shared/collection-records.ts'
import { inboxCollection, inboxEntries, inboxRules } from './fixtures/inbox.ts'

type InboxCell = CollectionCellProps<typeof inboxCollection>

const areaIcons = {
  court: GavelIcon,
  deadlines: CalendarDotsIcon,
  monitoring: PulseIcon,
  tasks: ListChecksIcon,
}

const dueTones = {
  attention:
    'text-warning-foreground in-data-[state=selected]:text-[color-mix(in_srgb,var(--warning-foreground)_90%,var(--foreground))]',
  error: 'font-medium text-destructive-foreground',
  neutral: undefined,
}

function ReadCell({ record, report, texts }: InboxCell) {
  const { id, read, title } = record
  return (
    <Button
      aria-label={(read ? texts.markUnread : texts.markRead).replace(
        '{title}',
        title,
      )}
      onClick={() => report({ field: 'read', id, type: 'edit', value: !read })}
      size="icon-sm"
      variant="ghost"
    >
      <span
        aria-hidden="true"
        className={cn(
          'size-2.5 rounded-full',
          read ? 'border border-muted-foreground' : 'bg-primary',
        )}
      />
    </Button>
  )
}

function AreaCell({ labels, record }: InboxCell) {
  const AreaIcon = areaIcons[record.area]
  return (
    <Stack align="center" className="min-w-0 gap-1.5" direction="row" gap="0">
      <AreaIcon aria-hidden="true" className="size-4 shrink-0" />
      <Text foreground="inherit" leading="none" size="sm" truncate>
        {labels.views[record.area]}
      </Text>
    </Stack>
  )
}

function DueCell({ record, texts }: InboxCell) {
  if (!record.due)
    return (
      <Text
        aria-label={texts.noDue}
        foreground="muted"
        leading="none"
        role="img"
        size="sm"
      >
        {texts.noDueMark}
      </Text>
    )
  return <span className={dueTones[record.due.tone]}>{record.due.label}</span>
}

function ReceivedCell({ record, report }: InboxCell) {
  const hintId = useId()
  return (
    <Tooltip>
      <TooltipTrigger
        aria-describedby={hintId}
        className="cursor-pointer rounded-sm text-muted-foreground tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => report({ id: record.id, type: 'open' })}
        render={<button type="button" />}
      >
        {record.received}
      </TooltipTrigger>
      <span hidden id={hintId}>
        {record.receivedHint}
      </span>
      <TooltipPopup>{record.receivedHint}</TooltipPopup>
    </Tooltip>
  )
}

const inboxParts = defineCollectionParts(inboxCollection, {
  cells: {
    area: AreaCell,
    due: DueCell,
    entry: ({ record }) => (
      <Text
        className="block min-w-0"
        foreground="inherit"
        leading="none"
        size="sm"
        truncate
        weight={record.read ? 'normal' : 'semibold'}
      >
        {record.title}
      </Text>
    ),
    origin: ({ record, texts }) => (
      <Text foreground="inherit" leading="none" size="sm">
        {texts.origins[record.origin]}
      </Text>
    ),
    read: ReadCell,
    reason: ({ record }) => (
      <Text
        className="block max-w-80"
        foreground="muted"
        leading="none"
        size="sm"
        truncate
      >
        {record.reason}
      </Text>
    ),
    received: ReceivedCell,
  },
})

/** What arrived for a person, from every area of the product, in one table with the unread entries in bold. */
const meta = preview.meta({
  args: {
    definition: inboxCollection,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    parts: inboxParts,
    records: inboxEntries,
  },
  component: Collection<typeof inboxCollection>,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Data/Inbox',
})

/** For notices from several areas that a person clears one by one or many at a time: a view for each area, and read or unread in the row. */
export const Inbox1 = meta.story({
  name: 'Inbox1',
  parameters: { docs: { source: { inlineLimit: 700 } } },
  render: function Render({ onAction, onStateChange, ...args }) {
    const [state, setState] = useState<
      CollectionStateOf<typeof inboxCollection>
    >(() => initialCollectionState(inboxCollection))
    const [records, setRecords] = useState(args.records)
    const shown = pageOfRecords(records, state, inboxRules)
    return (
      <Collection
        {...args}
        onAction={(action) => {
          if (action.type === 'run' && action.action === 'markRead')
            setRecords((current) =>
              current.map((entry) =>
                action.ids.includes(entry.id)
                  ? { ...entry, read: true }
                  : entry,
              ),
            )
          else
            setRecords((current) =>
              applyRecordsAction(current, action, inboxRules),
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
