import { PulseIcon } from '@phosphor-icons/react'
import { formatDateRange } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import {
  Collection,
  type CollectionCellProps,
  CollectionSearchField,
  type CollectionSlotProps,
  type CollectionStateOf,
  defineCollectionParts,
  initialCollectionState,
  ProgressRing,
  SelectProperty,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  applyRecordsAction,
  pageOfRecords,
} from '../shared/collection-records.ts'
import {
  modules,
  modulesCollection,
  modulesRules,
  moduleStatusOptions,
} from './fixtures/modules.ts'

interface ModulesOptions {
  readonly search: string
}

type ModuleCell = CollectionCellProps<typeof modulesCollection, ModulesOptions>

function NameCell({ marks, record, texts }: ModuleCell) {
  const { owner } = record
  return (
    <Stack className="min-w-0" gap="0">
      <Stack align="center" className="gap-1.5" direction="row" gap="0">
        <Text foreground="inherit" size="sm" truncate weight="medium">
          {record.name}
        </Text>
        {marks}
      </Stack>
      <Stack align="center" className="min-w-0 gap-1.5" direction="row" gap="0">
        <Text foreground="muted" leading="none" size="sm">
          {record.kind}
        </Text>
        <Text aria-hidden="true" foreground="muted" leading="none" size="sm">
          ·
        </Text>
        <Avatar aria-hidden="true" className="size-4" size="sm">
          <AvatarImage alt="" src={owner.imageUrl} />
          <AvatarFallback>{getInitials(owner.label)}</AvatarFallback>
        </Avatar>
        <span className="sr-only">
          {texts.owner.replace('{name}', owner.label)}
        </span>
        <Text aria-hidden="true" foreground="muted" leading="none" size="sm">
          {owner.label}
        </Text>
        <Text aria-hidden="true" foreground="muted" leading="none" size="sm">
          ·
        </Text>
        <Text
          family="mono"
          foreground="muted"
          leading="none"
          size="sm"
          truncate
        >
          {record.domain}
        </Text>
      </Stack>
    </Stack>
  )
}

function ProgressCell({ locale, record, texts }: ModuleCell) {
  return (
    <Stack align="center" direction="row" gap="3">
      <ProgressRing
        className="size-7"
        ratio={record.progress}
        strokeWidth={12}
      />
      <Stack className="tabular-nums" gap="0">
        <Text foreground="inherit" leading="none" size="sm" weight="medium">
          {texts.ready.replace(
            '{percent}',
            formatAmount(record.progress, {
              locale,
              maximumFractionDigits: 0,
              style: 'percent',
            }),
          )}
        </Text>
        <Text foreground="muted" leading="none" size="sm">
          {texts.tasks
            .replace('{done}', String(record.tasksDone))
            .replace('{total}', String(record.tasksTotal))}
        </Text>
      </Stack>
    </Stack>
  )
}

function WindowCell({ locale, record, texts }: ModuleCell) {
  return (
    <Stack className="tabular-nums" gap="0">
      <Text foreground="inherit" leading="none" size="sm" weight="medium">
        {formatDateRange(
          new Date(record.startsOn),
          new Date(record.endsOn),
          'day',
          { locale, timeZone: 'UTC' },
        )}
      </Text>
      <Text foreground="muted" leading="none" size="sm">
        {texts.windowDays.replace('{days}', String(record.days))}
      </Text>
    </Stack>
  )
}

function StatusCell({ labels, record }: ModuleCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.status}
      options={moduleStatusOptions}
      value={record.status}
      variant="plain"
    />
  )
}

function ModulesSearch({
  options,
  report,
  texts,
}: CollectionSlotProps<typeof modulesCollection, ModulesOptions>) {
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

const modulesParts = defineCollectionParts<
  typeof modulesCollection,
  ModulesOptions
>(modulesCollection, {
  cells: {
    module: NameCell,
    progress: ProgressCell,
    status: StatusCell,
    window: WindowCell,
  },
  icons: { status: PulseIcon },
  options: { search: '' },
  slots: { toolbarStart: ModulesSearch },
})

/** The modules of a product as a table: the owner, the progress, the delivery window and the status of each one. */
const meta = preview.meta({
  args: {
    definition: modulesCollection,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    parts: modulesParts,
    records: modules,
  },
  component: Collection<typeof modulesCollection, ModulesOptions>,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Data/Modules',
})

/** For the parts of a product under construction, each with an owner, an address and a delivery window. */
export const Modules1 = meta.story({
  name: 'Modules1',
  parameters: { docs: { source: { inlineLimit: 700 } } },
  render: function Render({ onAction, onStateChange, ...args }) {
    const [state, setState] = useState<
      CollectionStateOf<typeof modulesCollection>
    >(() => initialCollectionState(modulesCollection))
    const [records, setRecords] = useState(args.records)
    const [search, setSearch] = useState('')
    const shown = pageOfRecords(records, state, { ...modulesRules, search })
    return (
      <Collection
        {...args}
        onAction={(action) => {
          if (action.type === 'event') {
            setSearch(action.payload)
            setState((current) => ({ ...current, page: 1 }))
          }
          if (action.type === 'run' && action.action === 'duplicate')
            setRecords((current) =>
              current.flatMap((record) =>
                action.ids.includes(record.id)
                  ? [
                      record,
                      {
                        ...record,
                        id: `${record.id}-${current.length}`,
                        name: `${record.name} (cópia)`,
                      },
                    ]
                  : record,
              ),
            )
          setRecords((current) =>
            applyRecordsAction(current, action, modulesRules),
          )
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          setState(next)
          onStateChange?.(next, change)
        }}
        pageCount={shown.pageCount}
        parts={{ ...modulesParts, options: { search } }}
        records={shown.records}
        state={{ ...state, page: shown.page }}
        total={shown.total}
      />
    )
  },
})
