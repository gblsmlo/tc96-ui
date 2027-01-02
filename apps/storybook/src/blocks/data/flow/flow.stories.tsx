import { formatDate } from '@tc96/core/helpers/date'
import {
  Collection,
  type CollectionCellProps,
  type CollectionStateOf,
  defineCollectionParts,
  initialCollectionState,
  StatusBadge,
} from '@tc96/patterns'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { pageOfRecords } from '../shared/collection-records.ts'
import {
  requestTones,
  serviceCatalogs,
  flowRequests,
  flowCollection,
  flowRules,
} from './fixtures/flow.ts'

type RequestCell = CollectionCellProps<typeof flowCollection>

function RequestNameCell({ record }: RequestCell) {
  return (
    <Stack className="min-w-0 py-1" gap="1">
      <Text
        foreground="inherit"
        leading="tight"
        size="sm"
        truncate
        weight="medium"
      >
        {record.name}
      </Text>
      <Text foreground="muted" leading="tight" size="xs" truncate>
        {record.subject}
      </Text>
    </Stack>
  )
}

function ServiceCell({ catalogs, record }: RequestCell) {
  const service = catalogs.services?.find(({ id }) => id === record.service)
  return (
    <Text foreground="inherit" leading="none" size="sm" truncate>
      {service?.label}
    </Text>
  )
}

function DurationCell({ record, texts }: RequestCell) {
  if (!record.duration)
    return (
      <Text
        aria-label={texts.noDuration}
        foreground="muted"
        leading="none"
        role="img"
        size="sm"
      >
        —
      </Text>
    )
  return (
    <Text
      className="tabular-nums"
      foreground="inherit"
      leading="none"
      size="sm"
    >
      {record.duration}
    </Text>
  )
}

const flowParts = defineCollectionParts(flowCollection, {
  cells: {
    answer: ({ record }) => (
      <Text
        className="block min-w-0"
        foreground="muted"
        leading="none"
        size="sm"
        truncate
      >
        {record.answer}
      </Text>
    ),
    attempts: ({ record }) => (
      <Text
        className="tabular-nums"
        foreground="inherit"
        leading="none"
        size="sm"
      >
        {record.attempts}
      </Text>
    ),
    duration: DurationCell,
    request: RequestNameCell,
    sent: ({ locale, record, timeZone }) => (
      <Text
        className="tabular-nums"
        foreground="muted"
        leading="none"
        size="sm"
      >
        {formatDate(new Date(record.sentAt), 'dayTime', { locale, timeZone })}
      </Text>
    ),
    service: ServiceCell,
    status: ({ labels, record }) => (
      <StatusBadge status={requestTones[record.status]}>
        {labels.options.status[record.status]}
      </StatusBadge>
    ),
  },
})

/** What the flows asked of the connected services, with what became of each request. */
const meta = preview.meta({
  args: {
    catalogs: serviceCatalogs,
    definition: flowCollection,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    parts: flowParts,
    records: flowRequests,
    timeZone: 'America/Sao_Paulo',
  },
  component: Collection<typeof flowCollection>,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Data/Flow',
})

/** For who watches every connected service at once: which requests failed and why, with the ones that can go again resent together. */
export const Flow1 = meta.story({
  name: 'Flow1',
  parameters: { docs: { source: { inlineLimit: 600 } } },
  render: function Render({ onAction, onStateChange, ...args }) {
    const [state, setState] = useState<
      CollectionStateOf<typeof flowCollection>
    >(() => initialCollectionState(flowCollection))
    const shown = pageOfRecords(args.records, state, flowRules)
    return (
      <Collection
        {...args}
        onAction={onAction}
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
