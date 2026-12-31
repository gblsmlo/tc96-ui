import {
  AddressBookIcon,
  ArchiveIcon,
  ArrowClockwiseIcon,
  BellIcon,
  BoxArrowUpIcon,
  BriefcaseIcon,
  BuildingsIcon,
  CalendarCheckIcon,
  CalendarXIcon,
  CaretDownIcon,
  ClockCounterClockwiseIcon,
  CoinsIcon,
  HandshakeIcon,
  HashIcon,
  HourglassIcon,
  ListBulletsIcon,
  QuotesIcon,
  ScalesIcon,
  StackIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import {
  Amount,
  Collection,
  type CollectionCatalogOption,
  type CollectionCellProps,
  CollectionKanbanCard,
  type CollectionProps,
  type CollectionRecordView,
  type CollectionSlotProps,
  CollectionTitle,
  DateProperty,
  defineCollectionParts,
  initialCollectionState,
  KanbanCardField,
  KanbanCardFieldLabel,
  KanbanCardFieldValue,
  PeopleProperty,
  PersonProperty,
  type PropertyOption,
  SelectProperty,
  StatusBadge,
  TagsProperty,
  TextProperty,
} from '@tc96/patterns'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { Button } from '@tc96/primitives/button'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { type ComponentType, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { avatarUrl } from '../../../test-utils/avatar-url.ts'
import {
  applyRecordsAction,
  type CollectionRules,
  pageOfRecords,
} from '../shared/collection-records.ts'
import { legalClients, legalOwners } from './fixtures/legal.ts'
import {
  matterCounts,
  matterKinds,
  matterPhases,
  matters,
  matterSavedViews,
  mattersCollection,
  mattersRules,
  matterTags,
} from './fixtures/legal-1.ts'
import {
  deadlineCounts,
  deadlines,
  deadlinesCollection,
  deadlinesRules,
  deadlineStatusOptions,
} from './fixtures/legal-2.ts'
import {
  publications,
  publicationsCollection,
  publicationsRules,
} from './fixtures/legal-3.ts'
import {
  monitoringCounts,
  monitorings,
  monitoringsCollection,
  monitoringsRules,
  monitoringStateOptions,
} from './fixtures/legal-4.ts'
import {
  contracts,
  contractsCollection,
  contractsRules,
  contractStatusOptions,
} from './fixtures/legal-5.ts'
import {
  fees,
  feesCollection,
  feesRules,
  feeStatusOptions,
} from './fixtures/legal-6.ts'
import {
  firmClients,
  firmClientsCollection,
  firmClientsRules,
  firmClientStatusOptions,
} from './fixtures/legal-7.ts'

function TitleCell({ record }: { record: { title: string } }) {
  return <CollectionTitle title={record.title} />
}

function TextValue({ value }: { value: number | string | null }) {
  return value === null ? null : (
    <Text
      className="block"
      foreground="inherit"
      size="sm"
      title={String(value)}
      truncate
    >
      {value}
    </Text>
  )
}

const toneClassName = {
  danger: 'text-destructive-foreground',
  neutral: 'text-muted-foreground',
  warning: 'text-warning-foreground',
}

function ToneText({
  value,
}: {
  value: { label: string; tone: keyof typeof toneClassName } | null
}) {
  return value ? (
    <span className={toneClassName[value.tone]}>{value.label}</span>
  ) : null
}

interface NumberTextProps {
  label: string
  texts: { copyNumber: string; noValue: string }
  value: string | null
}

function NumberText({ label, texts, value }: NumberTextProps) {
  return (
    <TextProperty
      ariaLabel={label}
      className="tabular-nums"
      copyable
      labels={{ copy: texts.copyNumber, fallback: texts.noValue }}
      value={value}
      variant="plain"
    />
  )
}

function NumberCell({
  labels,
  record,
  texts,
}: Pick<NumberTextProps, 'texts'> & {
  labels: { columns: { number: string } }
  record: { number: string | null }
}) {
  return (
    <NumberText
      label={labels.columns.number}
      texts={texts}
      value={record.number}
    />
  )
}

function People({ label, names }: { label: string; names: string[] }) {
  return (
    <PeopleProperty
      ariaLabel={label}
      options={names.map((name) => ({
        imageUrl: avatarUrl(name),
        label: name,
        value: name,
      }))}
      readOnly
      value={names}
      variant="plain"
    />
  )
}

function ClientsCell({
  labels,
  record,
}: {
  labels: { columns: { clients: string } }
  record: { clients: string[] }
}) {
  return <People label={labels.columns.clients} names={record.clients} />
}

interface OwnerCellProps {
  catalogs: { people?: readonly CollectionCatalogOption[] }
  labels: { columns: { owner: string } }
  record: { id: string; ownerId: string | null; readOnly?: boolean }
  report: (action: {
    field: 'ownerId'
    id: string
    type: 'edit'
    value: string
  }) => void
  texts: { unassigned: string }
}

function OwnerCell({
  catalogs,
  labels,
  record,
  report,
  texts,
}: OwnerCellProps) {
  return (
    <PersonProperty
      ariaLabel={labels.columns.owner}
      onValueChange={(value) =>
        report({ field: 'ownerId', id: record.id, type: 'edit', value })
      }
      options={(catalogs.people ?? []).map(({ id, imageUrl, label }) => ({
        imageUrl,
        label,
        value: id,
      }))}
      placeholder={texts.unassigned}
      readOnly={record.readOnly}
      value={record.ownerId}
      variant="plain"
    />
  )
}

interface StageSelectProps<TStage extends string> {
  label: string
  onChange: (stage: TStage) => void
  options: readonly (PropertyOption & { value: TStage })[]
  record: { readOnly?: boolean }
  value: TStage
}

function StageSelect<TStage extends string>({
  label,
  onChange,
  options,
  record,
  value,
}: StageSelectProps<TStage>) {
  return (
    <SelectProperty
      ariaLabel={label}
      onValueChange={(next) => {
        const stage = options.find((option) => option.value === next)
        if (stage) onChange(stage.value)
      }}
      options={options}
      readOnly={record.readOnly}
      value={value}
      variant="plain"
    />
  )
}

interface DateTextProps {
  label: string
  locale: string
  texts: { noValue: string }
  timeZone?: string
  value: string | null
}

function DateText({ label, texts, ...props }: DateTextProps) {
  return (
    <DateProperty
      ariaLabel={label}
      labels={{ fallback: texts.noValue }}
      variant="plain"
      {...props}
    />
  )
}

function DateTimeText({ label, texts, ...props }: DateTextProps) {
  const { locale, timeZone, value } = props
  return (
    <DateProperty
      ariaLabel={label}
      displayLabel={
        value === null
          ? undefined
          : formatDate(new Date(value), 'dayTime', { locale, timeZone })
      }
      labels={{ fallback: texts.noValue }}
      variant="plain"
      {...props}
    />
  )
}

function AmountCell({
  locale,
  record,
}: {
  locale: string
  record: { amount: number | null }
}) {
  return record.amount === null ? null : (
    <Text foreground="inherit" size="sm">
      <Amount
        format={{ currency: 'BRL', locale, style: 'currency' }}
        value={record.amount}
      />
    </Text>
  )
}

const interactiveColumns = [
  'code',
  'number',
  'owner',
  'phase',
  'state',
  'status',
  'tags',
]

interface LegalCardProps extends CollectionRecordView {
  groupBy: string | null
  labels: { columns: Readonly<Record<string, string>> }
  visibleColumns: readonly string[]
}

function LegalCard({
  cells,
  footer = null,
  stageColumn,
  ...props
}: LegalCardProps & {
  cells: Readonly<Record<string, ComponentType<never>>>
  footer?: React.ReactNode
  stageColumn: string
}) {
  const { groupBy, labels, visibleColumns } = props
  const grouped = groupBy === 'stage' ? stageColumn : groupBy
  return (
    <CollectionKanbanCard
      {...props}
      fields={visibleColumns
        .filter((id) => id !== 'title' && id !== grouped)
        .map((id) => {
          const Cell = cells[id] as ComponentType<LegalCardProps>
          return (
            <KanbanCardField key={id}>
              <KanbanCardFieldLabel>{labels.columns[id]}</KanbanCardFieldLabel>
              <KanbanCardFieldValue
                interactive={interactiveColumns.includes(id)}
              >
                <Cell {...props} />
              </KanbanCardFieldValue>
            </KanbanCardField>
          )
        })}
      footer={footer}
    />
  )
}

function useLegalRecords<
  D extends CollectionDefinition,
  TRecord extends { readonly id: string },
>(definition: D, sample: readonly TRecord[], rules: CollectionRules<TRecord>) {
  const [state, setState] = useState(() => initialCollectionState(definition))
  const [records, setRecords] = useState(sample)
  const { page, ...shown } = pageOfRecords(records, state, rules)
  return {
    apply: (action: object) =>
      setRecords((current) => applyRecordsAction(current, action, rules)),
    setState,
    shown: { ...shown, state: { ...state, page } },
  }
}

type MatterCell = CollectionCellProps<typeof mattersCollection>

function ArchivedBadge({ texts }: Pick<MatterCell, 'texts'>) {
  return (
    <StatusBadge className="shrink-0" status="warning">
      {texts.archived}
    </StatusBadge>
  )
}

const matterCells = {
  area: ({ record, texts }: MatterCell) => (
    <TextValue value={texts.areas[record.area]} />
  ),
  clients: ClientsCell,
  court: ({ record }: MatterCell) => <TextValue value={record.court} />,
  deadline: ({ record }: MatterCell) => (
    <ToneText value={record.nextDeadline} />
  ),
  instance: ({ record }: MatterCell) => <TextValue value={record.instance} />,
  kind: ({ record, texts }: MatterCell) => (
    <TextValue value={texts.kinds[record.kind]} />
  ),
  number: NumberCell,
  owner: OwnerCell,
  phase: ({ labels, record, report }: MatterCell) => (
    <StageSelect
      label={labels.columns.phase}
      onChange={(value) =>
        report({ field: 'phaseId', id: record.id, type: 'edit', value })
      }
      options={matterPhases
        .filter(({ id }) => record.phases.includes(id))
        .map(({ id, label }) => ({ label, value: id }))}
      record={record}
      value={record.phaseId}
    />
  ),
  pole: ({ labels, record }: MatterCell) => (
    <TextValue value={record.pole && labels.options.pole[record.pole]} />
  ),
  tags: ({ labels, record, report, texts }: MatterCell) => {
    const { count, ...picker } = texts.tagPicker
    return (
      <TagsProperty
        ariaLabel={labels.columns.tags}
        className="w-auto"
        display="count"
        labels={{
          ...picker,
          count: (total) =>
            (total === 1 ? count.one : count.other).replace(
              '{count}',
              String(total),
            ),
        }}
        onValueChange={(value) =>
          report({
            field: 'tagIds',
            id: record.id,
            type: 'edit',
            value: [...value],
          })
        }
        options={matterTags.map(({ id, label }) => ({ label, value: id }))}
        placeholder={picker.add}
        value={record.tagIds}
        variant="plain"
      />
    )
  },
  title: ({ record, texts }: MatterCell) => (
    <Stack align="center" className="min-w-0" direction="row">
      <Text foreground="inherit" size="sm" truncate weight="medium">
        {record.title}
      </Text>
      {record.archived ? <ArchivedBadge texts={texts} /> : null}
    </Stack>
  ),
}

function MatterCreate({
  pending,
  report,
  state,
  texts,
}: CollectionSlotProps<typeof mattersCollection>) {
  const { view } = state
  if (view === 'lawsuit' || view === 'matter')
    return (
      <ToolbarButton
        disabled={pending}
        onClick={() => report({ option: view, type: 'create' })}
        render={<Button type="button" />}
      >
        {texts.createKinds[view]}
      </ToolbarButton>
    )
  return (
    <Menu>
      <MenuTrigger
        aria-label={texts.createName}
        disabled={pending}
        render={
          <ToolbarButton disabled={pending} render={<Button type="button" />} />
        }
      >
        {texts.createMenu}
        <CaretDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {(['lawsuit', 'matter'] as const).map((kind) => (
          <MenuItem
            key={kind}
            onClick={() => report({ option: kind, type: 'create' })}
          >
            <Stack className="gap-0.5" gap="0">
              {texts.kinds[kind]}
              <Text foreground="muted" size="xs">
                {texts.kindHints[kind]}
              </Text>
            </Stack>
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

const mattersParts = defineCollectionParts(mattersCollection, {
  cells: matterCells,
  icons: {
    archive: ArchiveIcon,
    archived: BoxArrowUpIcon,
    area: StackIcon,
    client: propertyIcons.client,
    court: BuildingsIcon,
    date: propertyIcons.date,
    instance: BriefcaseIcon,
    number: HashIcon,
    person: propertyIcons.person,
    phase: propertyIcons.phase,
    pole: ScalesIcon,
    situation: ArchiveIcon,
    tags: propertyIcons.tags,
    type: propertyIcons.type,
    unarchive: BoxArrowUpIcon,
  },
  records: {
    kanban: (props) => (
      <LegalCard
        {...props}
        cells={matterCells}
        footer={
          props.record.archived ? <ArchivedBadge texts={props.texts} /> : null
        }
        stageColumn="phase"
      />
    ),
  },
  slots: { toolbarEnd: MatterCreate },
})

type DeadlineCell = CollectionCellProps<typeof deadlinesCollection>

const deadlineCells = {
  clients: ClientsCell,
  daysLeft: ({ record }: DeadlineCell) => <ToneText value={record.daysLeft} />,
  fatalDate: ({ labels, record, ...props }: DeadlineCell) => (
    <DateText
      label={labels.columns.fatalDate}
      locale={props.locale}
      texts={props.texts}
      timeZone={props.timeZone}
      value={record.fatalDate}
    />
  ),
  internalDate: ({ labels, record, ...props }: DeadlineCell) => (
    <DateText
      label={labels.columns.internalDate}
      locale={props.locale}
      texts={props.texts}
      timeZone={props.timeZone}
      value={record.internalDate}
    />
  ),
  kind: ({ record }: DeadlineCell) => <TextValue value={record.kind} />,
  lawsuit: ({ record }: DeadlineCell) => (
    <TextValue value={record.lawsuitTitle} />
  ),
  number: NumberCell,
  owner: OwnerCell,
  status: ({ labels, record, report }: DeadlineCell) => (
    <StageSelect
      label={labels.columns.status}
      onChange={(value) =>
        report({ field: 'status', id: record.id, type: 'edit', value })
      }
      options={deadlineStatusOptions}
      record={record}
      value={record.status}
    />
  ),
  title: TitleCell,
}

const deadlinesParts = defineCollectionParts(deadlinesCollection, {
  cells: deadlineCells,
  icons: {
    case: propertyIcons.case,
    client: propertyIcons.client,
    daysLeft: HourglassIcon,
    fatalDate: CalendarXIcon,
    internalDate: CalendarCheckIcon,
    number: HashIcon,
    person: propertyIcons.person,
    phase: propertyIcons.phase,
    status: propertyIcons.status,
    type: propertyIcons.type,
  },
  records: {
    kanban: (props) => (
      <LegalCard {...props} cells={deadlineCells} stageColumn="status" />
    ),
  },
})

const publicationsParts = defineCollectionParts(publicationsCollection, {
  cells: {
    availableOn: ({ labels, locale, record, texts, timeZone }) => (
      <DateText
        label={labels.columns.availableOn}
        locale={locale}
        texts={texts}
        timeZone={timeZone}
        value={record.availableOn}
      />
    ),
    excerpt: ({ record }) => <TextValue value={record.excerpt} />,
    lawsuit: ({ record }) => <TextValue value={record.lawsuitTitle} />,
    lawyers: ({ labels, record }) => (
      <People label={labels.columns.lawyers} names={record.lawyers} />
    ),
    number: NumberCell,
    title: TitleCell,
    tribunal: ({ record }) => <TextValue value={record.tribunal} />,
    wait: ({ record }) => <TextValue value={record.wait} />,
  },
  icons: {
    case: propertyIcons.case,
    court: BuildingsIcon,
    date: propertyIcons.date,
    daysLeft: HourglassIcon,
    excerpt: QuotesIcon,
    number: HashIcon,
    person: propertyIcons.person,
  },
})

type MonitoringCell = CollectionCellProps<typeof monitoringsCollection>

const monitoringCells = {
  clients: ClientsCell,
  court: ({ record }: MonitoringCell) => <TextValue value={record.court} />,
  lastChecked: ({ labels, record, ...props }: MonitoringCell) => (
    <DateTimeText
      label={labels.columns.lastChecked}
      locale={props.locale}
      texts={props.texts}
      timeZone={props.timeZone}
      value={record.lastCheckedAt}
    />
  ),
  lastError: ({ record }: MonitoringCell) => (
    <TextValue value={record.lastError} />
  ),
  lastMovement: ({ record }: MonitoringCell) => (
    <TextValue value={record.lastMovement} />
  ),
  number: NumberCell,
  owner: OwnerCell,
  retryAt: ({ labels, record, ...props }: MonitoringCell) => (
    <DateTimeText
      label={labels.columns.retryAt}
      locale={props.locale}
      texts={props.texts}
      timeZone={props.timeZone}
      value={record.retryAt}
    />
  ),
  state: ({ labels, record, report }: MonitoringCell) => (
    <StageSelect
      label={labels.columns.state}
      onChange={(value) =>
        report({ field: 'state', id: record.id, type: 'edit', value })
      }
      options={monitoringStateOptions.filter(({ value }) =>
        record.states.includes(value),
      )}
      record={record}
      value={record.state}
    />
  ),
  title: TitleCell,
  unread: ({ record }: MonitoringCell) => (
    <TextValue value={record.unreadMovements || null} />
  ),
}

const monitoringsParts = defineCollectionParts(monitoringsCollection, {
  cells: monitoringCells,
  icons: {
    client: propertyIcons.client,
    court: BuildingsIcon,
    error: WarningCircleIcon,
    lastChecked: ClockCounterClockwiseIcon,
    movement: ListBulletsIcon,
    number: HashIcon,
    person: propertyIcons.person,
    phase: propertyIcons.phase,
    retry: ArrowClockwiseIcon,
    status: propertyIcons.status,
    unread: BellIcon,
  },
  records: {
    kanban: (props) => (
      <LegalCard {...props} cells={monitoringCells} stageColumn="state" />
    ),
  },
})

type ContractCell = CollectionCellProps<typeof contractsCollection>

const contractCells = {
  amount: AmountCell,
  clients: ClientsCell,
  code: ({ labels, record, texts }: ContractCell) => (
    <NumberText label={labels.columns.code} texts={texts} value={record.code} />
  ),
  counterparty: ({ record }: ContractCell) => (
    <TextValue value={record.counterparty} />
  ),
  endsOn: ({ labels, record, ...props }: ContractCell) => (
    <DateText
      label={labels.columns.endsOn}
      locale={props.locale}
      texts={props.texts}
      timeZone={props.timeZone}
      value={record.endsOn}
    />
  ),
  owner: OwnerCell,
  status: ({ labels, record, report }: ContractCell) => (
    <StageSelect
      label={labels.columns.status}
      onChange={(value) =>
        report({ field: 'status', id: record.id, type: 'edit', value })
      }
      options={contractStatusOptions}
      record={record}
      value={record.status}
    />
  ),
  title: TitleCell,
  type: ({ record, texts }: ContractCell) => (
    <TextValue value={texts.contractTypes[record.type]} />
  ),
}

const contractsParts = defineCollectionParts(contractsCollection, {
  cells: contractCells,
  icons: {
    amount: propertyIcons.amount,
    client: propertyIcons.client,
    counterparty: HandshakeIcon,
    fatalDate: CalendarXIcon,
    number: HashIcon,
    person: propertyIcons.person,
    phase: propertyIcons.phase,
    status: propertyIcons.status,
    type: propertyIcons.type,
  },
  records: {
    kanban: (props) => (
      <LegalCard {...props} cells={contractCells} stageColumn="status" />
    ),
  },
})

type FeeCell = CollectionCellProps<typeof feesCollection>

const feeCells = {
  amount: AmountCell,
  billingModel: ({ record, texts }: FeeCell) => (
    <TextValue value={texts.billingModels[record.billingModel]} />
  ),
  clients: ClientsCell,
  owner: OwnerCell,
  status: ({ labels, record, report }: FeeCell) => (
    <StageSelect
      label={labels.columns.status}
      onChange={(value) =>
        report({ field: 'status', id: record.id, type: 'edit', value })
      }
      options={feeStatusOptions}
      record={record}
      value={record.status}
    />
  ),
  title: TitleCell,
}

const feesParts = defineCollectionParts(feesCollection, {
  cells: feeCells,
  icons: {
    amount: propertyIcons.amount,
    billing: CoinsIcon,
    client: propertyIcons.client,
    person: propertyIcons.person,
    phase: propertyIcons.phase,
    status: propertyIcons.status,
  },
  records: {
    kanban: (props) => (
      <LegalCard {...props} cells={feeCells} stageColumn="status" />
    ),
  },
})

type FirmClientCell = CollectionCellProps<typeof firmClientsCollection>

const firmClientCells = {
  cases: ({ record }: FirmClientCell) => (
    <span className="tabular-nums">{record.activeCases}</span>
  ),
  contact: ({ record }: FirmClientCell) =>
    record.contact ? (
      <span className="grid min-w-0">
        <span className="truncate">{record.contact.name}</span>
        <span className="truncate text-muted-foreground">
          {record.contact.email}
        </span>
      </span>
    ) : null,
  contracts: ({ record }: FirmClientCell) => (
    <span className="tabular-nums">{record.contracts}</span>
  ),
  kind: ({ record, texts }: FirmClientCell) => (
    <TextValue value={texts.clientKinds[record.kind]} />
  ),
  owner: OwnerCell,
  since: ({ labels, record, ...props }: FirmClientCell) => (
    <DateText
      label={labels.columns.since}
      locale={props.locale}
      texts={props.texts}
      timeZone={props.timeZone}
      value={record.clientSince}
    />
  ),
  status: ({ labels, record, report }: FirmClientCell) => (
    <StageSelect
      label={labels.columns.status}
      onChange={(value) =>
        report({ field: 'status', id: record.id, type: 'edit', value })
      }
      options={firmClientStatusOptions}
      record={record}
      value={record.status}
    />
  ),
  title: TitleCell,
}

const firmClientsParts = defineCollectionParts(firmClientsCollection, {
  cells: firmClientCells,
  icons: {
    case: propertyIcons.case,
    contact: AddressBookIcon,
    contract: propertyIcons.contract,
    date: propertyIcons.date,
    person: propertyIcons.person,
    phase: propertyIcons.phase,
    status: propertyIcons.status,
    type: propertyIcons.type,
  },
  records: {
    kanban: (props) => (
      <LegalCard {...props} cells={firmClientCells} stageColumn="status" />
    ),
  },
})

/** The lists of a law firm, one per subject: the cases, their deadlines and publications, the contracts, the fees and the clients. */
const meta = preview.meta({
  component: Collection as ComponentType<{ locale?: string }>,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Data/Legal',
})

/** For the lawsuits and the advisory cases of the firm, each kind with its own phases, in a table or on a board. */
export const Legal1 = meta
  .type<{ args: CollectionProps<typeof mattersCollection> }>()
  .story({
    args: {
      catalogs: {
        clients: legalClients,
        kinds: matterKinds,
        people: legalOwners,
        tags: matterTags,
      },
      counts: matterCounts,
      definition: mattersCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: mattersParts,
      records: matters,
      savedViews: matterSavedViews,
    },
    name: 'Legal1',
    parameters: { docs: { source: { inlineLimit: 700 } } },
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useLegalRecords(
        mattersCollection,
        args.records,
        mattersRules,
      )
      const { selectedIds, view } = shown.state
      const phases = matterPhases.filter(
        ({ kind }) => view === 'all' || kind === view,
      )
      const selected = shown.records.filter(({ id }) =>
        selectedIds.includes(id),
      )
      return (
        <Collection
          {...args}
          {...shown}
          catalogs={{
            ...args.catalogs,
            phases,
            stageChoices: phases.filter(({ id }) =>
              selected.every((matter) => matter.phases.includes(id)),
            ),
          }}
          onAction={(action) => {
            apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            const saved = matterSavedViews.find(
              ({ id }) =>
                change.type === 'savedView' && id === change.savedViewId,
            )
            setState(
              saved
                ? {
                    ...initialCollectionState(mattersCollection),
                    ...saved.settings,
                    savedViewId: saved.id,
                  }
                : next,
            )
            onStateChange?.(next, change)
          }}
        />
      )
    },
  })

/** For the deadlines of the lawsuits, with the final date, the internal date and what is left, in a table or on a board by status. */
export const Legal2 = meta
  .type<{ args: CollectionProps<typeof deadlinesCollection> }>()
  .story({
    args: {
      catalogs: { clients: legalClients, people: legalOwners },
      counts: deadlineCounts,
      definition: deadlinesCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: deadlinesParts,
      records: deadlines,
    },
    name: 'Legal2',
    parameters: { docs: { source: { inlineLimit: 500 } } },
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useLegalRecords(
        deadlinesCollection,
        args.records,
        deadlinesRules,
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

/** For the publications of the courts, linked or not to a lawsuit, read in a table before someone decides on each one. */
export const Legal3 = meta
  .type<{ args: CollectionProps<typeof publicationsCollection> }>()
  .story({
    args: {
      definition: publicationsCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: publicationsParts,
      records: publications,
    },
    name: 'Legal3',
    parameters: { docs: { source: { inlineLimit: 400 } } },
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useLegalRecords(
        publicationsCollection,
        args.records,
        publicationsRules,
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

/** For the lawsuits followed at the courts, with the last check, the last update and what failed. */
export const Legal4 = meta
  .type<{ args: CollectionProps<typeof monitoringsCollection> }>()
  .story({
    args: {
      catalogs: { clients: legalClients, people: legalOwners },
      counts: monitoringCounts,
      definition: monitoringsCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: monitoringsParts,
      records: monitorings,
    },
    name: 'Legal4',
    parameters: { docs: { source: { inlineLimit: 500 } } },
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useLegalRecords(
        monitoringsCollection,
        args.records,
        monitoringsRules,
      )
      const selected = shown.records.filter(({ id }) =>
        shown.state.selectedIds.includes(id),
      )
      return (
        <Collection
          {...args}
          {...shown}
          catalogs={{
            ...args.catalogs,
            stageChoices: monitoringStateOptions
              .filter(({ value }) =>
                selected.every(({ states }) => states.includes(value)),
              )
              .map(({ label, value }) => ({ id: value, label })),
          }}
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

/** For the contracts of the clients, with the other party, the term and the amount, in a table or on a board by status. */
export const Legal5 = meta
  .type<{ args: CollectionProps<typeof contractsCollection> }>()
  .story({
    args: {
      catalogs: { clients: legalClients, people: legalOwners },

      definition: contractsCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: contractsParts,
      records: contracts,
    },
    name: 'Legal5',
    parameters: { docs: { source: { inlineLimit: 400 } } },
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useLegalRecords(
        contractsCollection,
        args.records,
        contractsRules,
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

/** For the fee agreements of the firm, with the billing model and the amount of each one. */
export const Legal6 = meta
  .type<{ args: CollectionProps<typeof feesCollection> }>()
  .story({
    args: {
      catalogs: { clients: legalClients, people: legalOwners },

      definition: feesCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: feesParts,
      records: fees,
    },
    name: 'Legal6',
    parameters: { docs: { source: { inlineLimit: 400 } } },
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useLegalRecords(
        feesCollection,
        args.records,
        feesRules,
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

/** For the clients of the firm, companies and people, with the main contact and how many cases and contracts each one has. */
export const Legal7 = meta
  .type<{ args: CollectionProps<typeof firmClientsCollection> }>()
  .story({
    args: {
      catalogs: { people: legalOwners },

      definition: firmClientsCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: firmClientsParts,
      records: firmClients,
    },
    name: 'Legal7',
    parameters: { docs: { source: { inlineLimit: 400 } } },
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useLegalRecords(
        firmClientsCollection,
        args.records,
        firmClientsRules,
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
