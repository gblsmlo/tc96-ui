import {
  CalendarDotsIcon,
  HashIcon,
  PlusIcon,
  ReceiptIcon,
  ShapesIcon,
  UserIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@tc96/ui/input'
import {
  Checklist,
  DateProperty,
  RecordGroup,
  RecordGroupAction,
  RecordGroupDivider,
  RecordGroupFilter,
  type RecordGroupFilterValues,
  RecordGroupItem,
  RecordGroupLink,
  RecordGroupMetric,
  RecordGroupMetrics,
  type RecordGroupProps,
  RecordGroupRow,
  RecordGroupSubgroup,
  type RecordGroupVariant,
  RecordPreview,
  RecordPreviewBody,
  RecordStatusBadge,
  SelectProperty,
  TextProperty,
} from '@tc96/ui/patterns'
import { type ComponentProps, type ReactNode, useState } from 'react'
import {
  expect,
  fireEvent,
  fn,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import { IconSlot, Slot } from '../../test-utils/anatomy-slot'
import { ptBRPropertyLabels } from '../properties/properties-labels.ts'
import { part, rowsOf } from './fixtures/group-dom'
import * as activity from './layouts/activity.tsx'
import * as affiliations from './layouts/affiliations.tsx'
import * as court from './layouts/court.tsx'
import * as documents from './layouts/documents.tsx'
import * as events from './layouts/events.tsx'
import * as feed from './layouts/feed.tsx'
import * as finance from './layouts/finance.tsx'
import * as items from './layouts/items.tsx'
import {
  InstallmentsGroup,
  InstallmentsLinkGroup,
  installments,
} from './layouts/items.tsx'
import { LinkedRecordsGroup } from './layouts/links.tsx'
import * as matter from './layouts/matter.tsx'
import { IndicatorsGroup } from './layouts/metrics.tsx'
import * as parties from './layouts/parties.tsx'
import * as relations from './layouts/relations.tsx'
import { PropertiesGroup, statusOptions } from './layouts/rows.tsx'
import * as service from './layouts/service.tsx'
import * as tasks from './layouts/tasks.tsx'
import * as timesheet from './layouts/timesheet.tsx'
import { RecordGroupCanvas } from './record-group-canvas.tsx'
import {
  recordGroupControlArgs,
  recordGroupVariants,
} from './record-group-controls.ts'
import { ComposedRecordGroup } from './record-group-layouts.tsx'

const layoutsDefaults = {
  decorators: [RecordGroupCanvas],
} satisfies Story

const excludedControls = [
  'actionsAlign',
  'chevron',
  'collapsible',
  'defaultOpen',
  'empty',
  'footer',
  'variant',
]

const variantTitles: Record<RecordGroupVariant, string> = {
  card: 'Card',
  inset: 'Inset',
  plain: 'Plain',
}

const variantsDefaults = {
  args: { ...recordGroupControlArgs, footer: false },
  decorators: [RecordGroupCanvas],
  parameters: {
    controls: { exclude: excludedControls },
  },
  render: (args) => <ComposedRecordGroup {...args} />,
} satisfies ControlsStory

const longTitle =
  'Customer onboarding, compliance review and contract renewal details'

const ignore = () => undefined

const regionOf = (canvasElement: HTMLElement, name: string) =>
  within(canvasElement).getByRole('region', { name })

const shellRootSlotIn = (region: HTMLElement, slot: string) =>
  region.querySelector(`[data-slot="${slot}"]`) as HTMLElement

const shellRootDefaults = {
  args: { onAction: fn() },
  decorators: [RecordGroupCanvas],
  render: ({ onAction }) => (
    <ComposedRecordGroup
      {...recordGroupControlArgs}
      onAction={onAction}
      title={longTitle}
    />
  ),
} satisfies ControlsStory

const slotsOf = (scope: Element, prefix: string) =>
  [...scope.querySelectorAll(`[data-slot^="${prefix}"]`)].map((node) =>
    node.getAttribute('data-slot'),
  )

const widthOf = (scope: HTMLElement, selector: string) =>
  (scope.querySelector(selector) as HTMLElement).getBoundingClientRect().width

const anatomyDefaults = {
  decorators: [RecordGroupCanvas],
} satisfies Story

const add = fn()

function DisableAfterFirstClick() {
  const [disabled, setDisabled] = useState(false)

  return (
    <div className="flex items-center gap-2">
      <RecordGroupAction
        disabled={disabled}
        icon={PlusIcon}
        label="Add property"
        onClick={add}
      />
      <button onClick={() => setDisabled(true)} type="button">
        Disable action
      </button>
    </div>
  )
}

const rowSelector = [
  '[data-slot="record-group-row"]',
  '[data-slot="record-group-item"]',
  '[data-slot="record-group-link"]',
].join(', ')

const openSubgroups = async (canvasElement: HTMLElement) => {
  for (const trigger of canvasElement.querySelectorAll<HTMLElement>(
    '[data-slot="record-group-subgroup"] h3 > button[aria-expanded="false"]',
  )) {
    await userEvent.click(trigger)
    await waitFor(() =>
      expect(trigger).toHaveAttribute('aria-expanded', 'true'),
    )
  }
}

const expectRowsFit = async (canvasElement: HTMLElement) => {
  await openSubgroups(canvasElement)
  const rows = canvasElement.querySelectorAll<HTMLElement>(rowSelector)

  await expect(rows.length).toBeGreaterThan(0)
  await waitFor(async () => {
    for (const row of rows) {
      const bound = (row.closest('[data-slot="collapsible-panel"]') ??
        row.closest('[data-slot="record-group"]')) as HTMLElement
      await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth)
      await expect(row.getBoundingClientRect().right).toBeLessThanOrEqual(
        bound.getBoundingClientRect().right + 0.5,
      )
    }
  })
  for (const heading of canvasElement.querySelectorAll<HTMLElement>(
    '[data-slot="record-group-subgroup"] h3',
  )) {
    await expect(heading.scrollWidth).toBeLessThanOrEqual(heading.clientWidth)
  }
  for (const badge of canvasElement.querySelectorAll<HTMLElement>(
    '[data-slot="badge"][data-color="custom"]',
  )) {
    await expect(badge.getAttribute('style')).toContain('color-mix(in srgb')
  }
}

const stack = (children: ReactNode) => (
  <div className="flex flex-col gap-6">{children}</div>
)

const arrangementsDefaults = {
  decorators: [RecordGroupCanvas],
} satisfies Story

const filters = [
  {
    allLabel: 'Todos os tipos',
    id: 'kind',
    label: 'Tipo',
    options: [
      { label: 'Tarefas', value: 'task' },
      { label: 'Prazos', value: 'deadline' },
      { label: 'Eventos', value: 'event' },
    ],
  },
  {
    allLabel: 'Todos os períodos',
    id: 'period',
    label: 'Período',
    options: [
      { label: 'Futuros', value: 'upcoming' },
      { label: 'Passados', value: 'past' },
    ],
  },
]

const sortOptions = [
  { label: 'Mais próximo', value: 'asc' },
  { label: 'Mais distante', value: 'desc' },
]

const onFilterValuesChange = fn()

const onSortChange = fn()

function ControlledFilter() {
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({})
  const [sortValue, setSortValue] = useState('asc')

  return (
    <RecordGroupFilter
      clearLabel="Limpar filtros"
      filterLabel="Filtros"
      filters={filters}
      filterValues={filterValues}
      label="Filtrar"
      onFilterValuesChange={(next) => {
        onFilterValuesChange(next)
        setFilterValues(next)
      }}
      onSortChange={(next) => {
        onSortChange(next)
        setSortValue(next)
      }}
      sortLabel="Ordenar"
      sortOptions={sortOptions}
      sortValue={sortValue}
    />
  )
}

const openPopup = async (canvasElement: HTMLElement, name = 'Filtrar') => {
  await userEvent.click(within(canvasElement).getByRole('button', { name }))
  const menu = await screen.findByRole('menu', { name: 'Filtrar' })
  await waitFor(() => expect(menu).toBeVisible())
  return within(menu)
}

const openSubmenu = async (
  popup: ReturnType<typeof within>,
  trigger: string | RegExp,
  firstItem: { name: string; role: 'menuitemcheckbox' | 'menuitemradio' },
) => {
  await userEvent.click(popup.getByRole('menuitem', { name: trigger }))
  const item = await screen.findByRole(firstItem.role, {
    name: firstItem.name,
  })
  const submenu = item.closest<HTMLElement>('[role="menu"]')
  if (!submenu) throw new Error('No submenu opened')
  await waitFor(() => expect(submenu).toBeVisible())
  return within(submenu)
}

const openChange = fn()

const openChanges = () => openChange.mock.calls.map(([next]) => next)

type Step = Omit<RecordGroupProps, 'title'>

function Steps({ steps }: Readonly<{ steps: Step[] }>) {
  const [index, setIndex] = useState(0)
  const step = steps[index] ?? {}

  return (
    <div className="flex flex-col gap-2">
      <button onClick={() => setIndex(index + 1)} type="button">
        Next step
      </button>
      <RecordGroup title="Details" {...step}>
        {step.children ?? <p>Body</p>}
      </RecordGroup>
    </div>
  )
}

const groupCollapseTriggerOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: 'Details' })

const nextStep = (canvasElement: HTMLElement) =>
  userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Next step' }),
  )

const groupCollapseDefaults = {
  args: { title: 'Details' },
  render: (args) => (
    <RecordGroup {...args}>
      <p>Body</p>
    </RecordGroup>
  ),
} satisfies Story

const groupLayoutVariants = ['card', 'inset', 'plain'] as const

const titles = { card: 'Card', inset: 'Inset', plain: 'Plain' } as const

const groupLayoutSlotIn = (element: HTMLElement, slot: string) =>
  element.querySelector(`[data-slot="${slot}"]`) as HTMLElement

const classesOf = (element: HTMLElement) => element.className.split(' ')

function EveryVariant({ empty = false }: Readonly<{ empty?: boolean }>) {
  return (
    <div className="flex w-96 flex-col gap-4">
      {groupLayoutVariants.map((variant) => (
        <RecordGroup
          empty={empty}
          key={variant}
          title={titles[variant]}
          variant={variant}
        >
          <p>Body</p>
        </RecordGroup>
      ))}
    </div>
  )
}

const groupLayoutDefaults = {
  args: { title: 'Details' },
  render: (args) => (
    <RecordGroup {...args}>
      <p>Body</p>
    </RecordGroup>
  ),
} satisfies Story

const itemsOf = (scope: HTMLElement) => [
  ...scope.querySelectorAll<HTMLElement>('[data-slot="record-group-item"]'),
]

const expectItemsFit = async (scope: HTMLElement) => {
  const items = itemsOf(scope)
  const long = (items[2] as HTMLElement).querySelector(
    '[data-slot="record-group-item-title"]',
  ) as HTMLElement

  await expect(items).toHaveLength(3)
  await expect(long.scrollWidth).toBeGreaterThan(long.clientWidth)
  for (const item of items) {
    const box = item.getBoundingClientRect()
    const trailing = (
      item.querySelector(
        '[data-slot="record-group-item-trailing"]',
      ) as HTMLElement
    ).getBoundingClientRect()

    await expect(trailing.width).toBeGreaterThan(0)
    await expect(trailing.right).toBeLessThanOrEqual(box.right + 0.5)
    await expect(item.scrollWidth).toBeLessThanOrEqual(item.clientWidth)
  }
}

function AmountsGroup() {
  const [amount, setAmount] = useState<Record<string, string>>(
    Object.fromEntries(installments.map(({ id }) => [id, '1.200,00'])),
  )

  return (
    <RecordGroup title="Valores" variant="inset">
      {installments.map((installment) => (
        <RecordGroupItem
          key={installment.id}
          leading={<ReceiptIcon aria-hidden />}
          title={installment.title}
        >
          <Input
            aria-label={`Valor da ${installment.title}`}
            className="w-28"
            inputMode="decimal"
            onChange={(event) =>
              setAmount((current) => ({
                ...current,
                [installment.id]: event.target.value,
              }))
            }
            size="sm"
            value={amount[installment.id]}
          />
        </RecordGroupItem>
      ))}
    </RecordGroup>
  )
}

const itemOf = (canvasElement: HTMLElement) =>
  canvasElement.querySelector('[data-slot="record-group-item"]') as HTMLElement

const itemsSlotOf = (canvasElement: HTMLElement, name: 'title' | 'trailing') =>
  canvasElement.querySelector(`[data-slot="record-group-item-${name}"]`)

const itemsDefaults = {
  decorators: [RecordGroupCanvas],
} satisfies Story

const open = fn()

const linkSlotOf = (canvasElement: HTMLElement, name: 'meta' | 'name') =>
  canvasElement.querySelector(`[data-slot="record-group-link-${name}"]`)

const rowOf = (label: HTMLElement) => {
  const row = label.closest<HTMLElement>('[data-slot="record-group-row"]')
  if (!row) throw new Error('row not found')
  return row
}

const rowValue = (row: HTMLElement) => {
  const value = row.querySelector<HTMLElement>(
    '[data-slot="record-group-row-value"]',
  )
  if (!value) throw new Error('row value not found')
  return value
}

const grid = (canvasElement: HTMLElement) =>
  canvasElement.querySelector(
    '[data-slot="record-group-metrics"]',
  ) as HTMLElement

const metricSlotOf = (canvasElement: HTMLElement, name: string) =>
  canvasElement.querySelector(`[data-slot="${name}"]`) as HTMLElement | null

const longLabel =
  'Expected delivery date agreed with the customer after the second review'

const longValue =
  'Mariana de Souza Albuquerque Figueiredo e Silva, Customer Success Department'

const labelText = (row: HTMLElement) =>
  part(row, 'label').lastElementChild as HTMLElement

const centerOf = (element: HTMLElement) => {
  const box = element.getBoundingClientRect()
  return box.top + box.height / 2
}

function RequestGroup() {
  const [title, setTitle] = useState<string | null>('Quarterly access review')
  const [status, setStatus] = useState<string | null>('progress')

  return (
    <RecordGroup title="Request">
      <RecordGroupRow label="Title" leading={<HashIcon aria-hidden />}>
        <TextProperty
          ariaLabel="Title"
          editing="inline"
          onCommit={setTitle}
          value={title}
          labels={ptBRPropertyLabels.text}
        />
      </RecordGroupRow>
      <RecordGroupRow label="Status" leading={<ShapesIcon aria-hidden />}>
        <SelectProperty
          ariaLabel="Status"
          onValueChange={setStatus}
          options={statusOptions}
          value={status}
        />
      </RecordGroupRow>
      <RecordGroupRow label="Due" leading={<CalendarDotsIcon aria-hidden />}>
        <DateProperty
          readOnly
          value="2026-10-21"
          variant="plain"
          labels={ptBRPropertyLabels.date}
        />
      </RecordGroupRow>
      <RecordGroupRow
        label={longLabel}
        leading={<CalendarDotsIcon aria-hidden />}
      >
        <DateProperty
          readOnly
          value="2026-10-21"
          variant="plain"
          labels={ptBRPropertyLabels.date}
        />
      </RecordGroupRow>
    </RecordGroup>
  )
}

function CustomerGroup() {
  return (
    <RecordGroup title="Customer">
      <RecordGroupRow
        align="between"
        label="Type"
        leading={<ShapesIcon aria-hidden />}
      >
        <TextProperty
          value="Document request"
          variant="plain"
          labels={ptBRPropertyLabels.text}
        />
      </RecordGroupRow>
      <RecordGroupRow
        align="between"
        label={longLabel}
        leading={<CalendarDotsIcon aria-hidden />}
      >
        <DateProperty
          readOnly
          value="2026-10-21"
          variant="plain"
          labels={ptBRPropertyLabels.date}
        />
      </RecordGroupRow>
      <RecordGroupRow
        align="between"
        label="Owner"
        leading={<UserIcon aria-hidden />}
      >
        <TextProperty
          value={longValue}
          variant="plain"
          labels={ptBRPropertyLabels.text}
        />
      </RecordGroupRow>
    </RecordGroup>
  )
}

const expectStartRows = async (region: HTMLElement) => {
  const rows = rowsOf(region)
  const widths = rows.map(
    (row) => part(row, 'label').getBoundingClientRect().width,
  )

  await expect(new Set(widths).size).toBe(1)
  await expect(widths[0]).toBeCloseTo(112, 0)
  for (const row of rows) {
    const label = part(row, 'label')
    const value = part(row, 'value')
    await expect(value.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      label.getBoundingClientRect().right - 0.5,
    )
    await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth)
    await expect(
      Math.abs(centerOf(label) - centerOf(value)),
    ).toBeLessThanOrEqual(3)
  }
}

const firstRow = (canvasElement: HTMLElement) =>
  rowsOf(canvasElement)[0] as HTMLElement

const rowsDefaults = {
  decorators: [RecordGroupCanvas],
} satisfies Story

const onAdd = fn()

const onSelect = fn()

const onViewAll = fn()

const shellDefaults = {
  decorators: [
    (Story) => (
      <div className="w-105 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Story

const tokens = {
  destructive: 'var(--destructive-foreground)',
  info: 'var(--info-foreground)',
  muted: 'var(--muted-foreground)',
  success: 'var(--success-foreground)',
  warning: 'var(--warning-foreground)',
} as const

const statuses = [
  { color: undefined, label: 'Em aberto' },
  { color: tokens.success, label: 'Quitado' },
  { color: tokens.destructive, label: 'Vencido' },
  { color: tokens.warning, label: 'Rascunho' },
  { color: tokens.info, label: 'Agendado' },
  { color: tokens.muted, label: 'Cancelado' },
] as const

const statusBadgeVariants = ['plain', 'inset', 'card'] as const

const badgesOf = (canvasElement: HTMLElement) => [
  ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="badge"]'),
]

const toggle = fn()

function Controlled() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col gap-2">
      <button onClick={() => setOpen(true)} type="button">
        Open outside
      </button>
      <RecordGroupSubgroup open={open} title="Versão 2">
        <p>Body</p>
      </RecordGroupSubgroup>
    </div>
  )
}

const subgroupTriggerOf = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('button', { name: /Versão 2/ })

const meta = {
  component: RecordGroup,
  subcomponents: {
    RecordGroupAction,
    RecordGroupDivider,
    RecordGroupFilter,
    RecordGroupItem,
    RecordGroupLink,
    RecordGroupMetric,
    RecordGroupMetrics,
    RecordGroupRow,
    RecordGroupSubgroup,
    RecordStatusBadge,
  },
  title: 'Patterns/RecordGroup',
} satisfies Meta<typeof RecordGroup>

export default meta

type Story = StoryObj<typeof meta>

type ControlsStory = StoryObj<ComponentProps<typeof ComposedRecordGroup>>

export const Default: ControlsStory = {
  args: recordGroupControlArgs,
  decorators: [RecordGroupCanvas],
  render: (args) => <ComposedRecordGroup {...args} />,
}

export const InsideRecordPreview: Story = {
  render: () => (
    <RecordPreview
      closeLabel="Close preview"
      description="Sprint 12"
      onOpenChange={() => undefined}
      open
      title="Implement onboarding"
    >
      <RecordPreviewBody>
        <RecordGroup collapsible={false} title="Details">
          <RecordGroupRow label="Status">In progress</RecordGroupRow>
          <RecordGroupRow label="Owner">Ana Lima</RecordGroupRow>
        </RecordGroup>
        <RecordGroup count={2} title="Notes">
          <RecordGroupRow label="Kickoff">Scheduled</RecordGroupRow>
        </RecordGroup>
      </RecordPreviewBody>
    </RecordPreview>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
      { name: 'Implement onboarding' },
    )

    await expect(
      within(dialog).getByRole('region', { name: 'Details' }),
    ).toBeVisible()
    await expect(
      within(dialog).getByRole('region', { name: /Notes/ }),
    ).toBeVisible()
  },
}

export const PropertyRows: Story = {
  ...layoutsDefaults,
  render: () => <PropertiesGroup />,
}

export const EditablePropertyRows: Story = {
  ...layoutsDefaults,
  render: () => <PropertiesGroup editable />,
}

export const BetweenPropertyRows: Story = {
  ...layoutsDefaults,
  render: () => <PropertiesGroup align="between" />,
}

export const Items: Story = {
  ...layoutsDefaults,
  render: () => <items.InstallmentsGroup editable />,
}

export const ItemsWithMenu: Story = {
  ...layoutsDefaults,
  render: () => <items.InstallmentsMenuGroup />,
}

export const ItemsWithLinkTitles: Story = {
  ...layoutsDefaults,
  render: () => <items.InstallmentsLinkGroup />,
}

export const Links: Story = {
  ...layoutsDefaults,
  render: () => <LinkedRecordsGroup />,
}

export const Metrics: Story = {
  ...layoutsDefaults,
  render: () => <IndicatorsGroup />,
}

export const OneColumnMetrics: Story = {
  ...layoutsDefaults,
  render: () => <IndicatorsGroup columns={1} />,
}

export const Activity: Story = {
  ...layoutsDefaults,
  render: () => <activity.ActivityGroup title="Atividades" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const ActivityPhaseHistory: Story = {
  ...layoutsDefaults,
  render: () => (
    <activity.PhaseHistoryGroup title="Histórico de fases" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const ActivityWithFilter: Story = {
  ...layoutsDefaults,
  render: () => (
    <activity.FilteredActivityGroup title="Atividades" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const ActivityWithPaging: Story = {
  ...layoutsDefaults,
  render: () => (
    <activity.PagedActivityGroup title="Atividades" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const Affiliations: Story = {
  ...layoutsDefaults,
  render: () => (
    <affiliations.AffiliationsGroup
      links={affiliations.people}
      title="Pessoas"
      variant="plain"
    />
  ),
  tags: ['!dev', '!autodocs'],
}

export const AffiliationsWithMenu: Story = {
  ...layoutsDefaults,
  render: () => (
    <affiliations.AffiliationsMenuGroup title="Pessoas" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const AffiliationsWithFilter: Story = {
  ...layoutsDefaults,
  render: () => (
    <affiliations.AffiliationsMenuGroup
      title="Pessoas"
      variant="plain"
      withFilter
    />
  ),
  tags: ['!dev', '!autodocs'],
}

export const Court: Story = {
  ...layoutsDefaults,
  render: () => <court.CourtGroup title="Tribunal" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const CourtWithProperties: Story = {
  ...layoutsDefaults,
  render: () => <court.CourtPropertiesGroup title="Tribunal" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const DocumentFiles: Story = {
  ...layoutsDefaults,
  render: () => (
    <documents.DocumentsGroup
      entries={documents.files}
      title="Documentos"
      variant="plain"
    />
  ),
  tags: ['!dev', '!autodocs'],
}

export const MixedDocuments: Story = {
  ...layoutsDefaults,
  render: () => (
    <documents.DocumentsGroup
      entries={documents.resources}
      title="Documentos"
      variant="plain"
    />
  ),
  tags: ['!dev', '!autodocs'],
}

export const DocumentsWithMenu: Story = {
  ...layoutsDefaults,
  render: () => (
    <documents.DocumentsMenuGroup title="Documentos" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const Events: Story = {
  ...layoutsDefaults,
  render: () => <events.EventsGroup title="Eventos" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const EventsWithMenu: Story = {
  ...layoutsDefaults,
  render: () => <events.EventsMenuGroup title="Eventos" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const Feed: Story = {
  ...layoutsDefaults,
  render: () => (
    <feed.FeedGroup title="Publicações e andamentos" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const FeedWithFilter: Story = {
  ...layoutsDefaults,
  render: () => (
    <feed.FilteredFeedGroup title="Publicações e andamentos" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const FeedWithPaging: Story = {
  ...layoutsDefaults,
  render: () => (
    <feed.PagedFeedGroup title="Publicações e andamentos" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const FinanceSummary: Story = {
  ...layoutsDefaults,
  render: () => <finance.SummaryGroup title="Honorários" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const FinanceEntries: Story = {
  ...layoutsDefaults,
  render: () => <finance.EntriesGroup title="Lançamentos" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const FinanceEntriesWithMenu: Story = {
  ...layoutsDefaults,
  render: () => (
    <finance.EntriesMenuGroup title="Lançamentos" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const FinanceEntriesWithFilterAndMenu: Story = {
  ...layoutsDefaults,
  render: () => (
    <finance.EntriesMenuGroup title="Lançamentos" variant="plain" withFilter />
  ),
  tags: ['!dev', '!autodocs'],
}

export const FinanceGrouped: Story = {
  ...layoutsDefaults,
  render: () => <finance.GroupedFinance title="Financeiro" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const FinanceInstallments: Story = {
  ...layoutsDefaults,
  render: () => <finance.InstallmentsGroup title="Parcelas" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const FinanceExpenses: Story = {
  ...layoutsDefaults,
  render: () => <finance.ExpensesGroup title="Despesas" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const MatterGrouped: Story = {
  ...layoutsDefaults,
  render: () => <matter.MatterGroup title="Processo" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const Parties: Story = {
  ...layoutsDefaults,
  render: () => <parties.PartiesGroup title="Partes" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const PartiesWithMenu: Story = {
  ...layoutsDefaults,
  render: () => <parties.PartiesMenuGroup title="Partes" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const PartiesWithFilter: Story = {
  ...layoutsDefaults,
  render: () => (
    <parties.PartiesMenuGroup title="Partes" variant="plain" withFilter />
  ),
  tags: ['!dev', '!autodocs'],
}

export const Relations: Story = {
  ...layoutsDefaults,
  render: () => <relations.RelationsGroup title="Vínculos" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const RelatedProceedings: Story = {
  ...layoutsDefaults,
  render: () => <relations.ProceedingsGroup title="Vínculos" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const RelationsWithMenu: Story = {
  ...layoutsDefaults,
  render: () => (
    <relations.RelationsMenuGroup title="Vínculos" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const ServiceGrouped: Story = {
  ...layoutsDefaults,
  render: () => <service.ServiceGroup title="Atendimento" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const ServiceEntries: Story = {
  ...layoutsDefaults,
  render: () => <service.EntriesGroup title="Atendimentos" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const Tasks: Story = {
  ...layoutsDefaults,
  render: () => <tasks.TasksGroup title="Tarefas" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const TasksWithMenu: Story = {
  ...layoutsDefaults,
  render: () => <tasks.TasksGroup title="Tarefas" variant="plain" withMenu />,
  tags: ['!dev', '!autodocs'],
}

export const TasksAgenda: Story = {
  ...layoutsDefaults,
  render: () => <tasks.AgendaGroup title="Agenda" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const TasksGrouped: Story = {
  ...layoutsDefaults,
  render: () => (
    <tasks.ProcessTodoGroup title="Prazos e tarefas" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const TimesheetSummary: Story = {
  ...layoutsDefaults,
  render: () => <timesheet.SummaryGroup title="Horas" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const TimesheetEntries: Story = {
  ...layoutsDefaults,
  render: () => (
    <timesheet.EntriesGroup title="Lançamentos de horas" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const TimesheetWithMenu: Story = {
  ...layoutsDefaults,
  render: () => (
    <timesheet.EntriesMenuGroup title="Lançamentos de horas" variant="plain" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const Variants: ControlsStory = {
  ...variantsDefaults,
  render: (args) => (
    <div className="flex flex-col gap-6">
      {recordGroupVariants.map((variant) => (
        <ComposedRecordGroup
          {...args}
          key={variant}
          title={variantTitles[variant]}
          variant={variant}
        />
      ))}
    </div>
  ),
  parameters: {
    ...variantsDefaults.parameters,
    ...{
      controls: { exclude: [...excludedControls, 'title'] },
    },
  },
}

export const Empty: ControlsStory = {
  ...variantsDefaults,
  args: { ...variantsDefaults.args, empty: true },
}

export const Loading: ControlsStory = {
  ...variantsDefaults,
  args: { ...variantsDefaults.args, loading: true },
}

export const TitleWrapsBesideTheActions: ControlsStory = {
  ...shellRootDefaults,
  play: async ({ args, canvasElement }) => {
    const region = regionOf(canvasElement, longTitle)
    const trigger = within(region).getByRole('button', { name: longTitle })
    const header = shellRootSlotIn(region, 'record-group-header')
    const action = within(region).getByRole('button', { name: 'Add property' })
    const titleText = trigger.querySelector('span') as HTMLElement

    await expect(titleText.scrollWidth).toBeLessThanOrEqual(
      titleText.clientWidth,
    )
    await expect(titleText.getBoundingClientRect().height).toBeGreaterThan(
      action.getBoundingClientRect().height,
    )
    await expect(header.scrollWidth).toBeLessThanOrEqual(header.clientWidth)
    await expect(action.getBoundingClientRect().right).toBeLessThanOrEqual(
      header.getBoundingClientRect().right + 0.5,
    )
    await expect(action.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const FooterSitsBelowTheRows: ControlsStory = {
  ...shellRootDefaults,
  play: async ({ args, canvasElement }) => {
    const region = regionOf(canvasElement, longTitle)
    const content = shellRootSlotIn(region, 'record-group-content')
    const footer = shellRootSlotIn(region, 'record-group-footer')

    await expect(footer.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      content.getBoundingClientRect().bottom - 0.5,
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const ActionsStayUsableWhenClosed: ControlsStory = {
  ...shellRootDefaults,
  play: async ({ args, canvasElement }) => {
    const region = regionOf(canvasElement, longTitle)
    const group = within(region)
    const trigger = group.getByRole('button', { name: longTitle })
    const action = group.getByRole('button', { name: 'Add property' })

    await userEvent.click(action)
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')

    await userEvent.click(trigger)
    await waitFor(() =>
      expect(trigger).toHaveAttribute('aria-expanded', 'false'),
    )
    await expect(action).toBeVisible()
    await userEvent.click(action)
    await expect(args.onAction).toHaveBeenCalledTimes(2)
  },
  tags: ['!dev', '!autodocs'],
}

export const FooterLeavesTheTabOrderOnClose: ControlsStory = {
  ...shellRootDefaults,
  play: async ({ args, canvasElement }) => {
    const region = regionOf(canvasElement, longTitle)
    const group = within(region)
    const trigger = group.getByRole('button', { name: longTitle })
    const panel = shellRootSlotIn(region, 'collapsible-panel')
    const footerButton = within(panel).getByRole('button', {
      name: 'View history',
    })

    await userEvent.click(trigger)
    await waitFor(() =>
      expect(panel.hasAttribute('data-ending-style')).toBe(true),
    )
    await expect(panel.getAnimations().length).toBeGreaterThan(0)
    await expect(footerButton.closest('[inert]')).not.toBeNull()
    footerButton.focus()
    await expect(document.activeElement).not.toBe(footerButton)

    await waitFor(() => expect(panel.isConnected).toBe(false))
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(
      group.queryByRole('button', { name: 'View history' }),
    ).toBeNull()

    await userEvent.click(trigger)
    await expect(await group.findByText('Owner')).toBeVisible()
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyOpensWithItsTextAtTheStart: ControlsStory = {
  ...shellRootDefaults,
  play: async ({ args, canvasElement }) => {
    const region = regionOf(canvasElement, 'Attachments')
    const group = within(region)
    const trigger = group.getByRole('button', { name: 'Attachments' })

    await expect(region).toHaveAttribute('data-empty', 'true')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(group.queryByText('No properties yet')).toBeNull()

    await userEvent.click(trigger)
    const message = await group.findByText('No properties yet')
    const content = shellRootSlotIn(region, 'record-group-content')
    await waitFor(() => {
      const contentBox = content.getBoundingClientRect()
      const messageBox = message.getBoundingClientRect()
      expect(Math.abs(messageBox.left - contentBox.left)).toBeLessThan(1)
      expect(Math.abs(messageBox.top - contentBox.top)).toBeLessThan(1)
    })
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  render: ({ onAction }) => (
    <ComposedRecordGroup
      {...recordGroupControlArgs}
      empty
      footer={false}
      onAction={onAction}
      title="Attachments"
    />
  ),
  tags: ['!dev', '!autodocs'],
}

export const PlainChecklistTakesTheRowHeight: ControlsStory = {
  ...shellRootDefaults,
  play: async ({ args, canvasElement }) => {
    const group = regionOf(canvasElement, 'Tarefas')
    const items = group.querySelectorAll<HTMLElement>(
      '[data-slot="checklist-item"]',
    )

    await expect(
      within(group).getByRole('region', { name: 'Lista de tarefas' }),
    ).toHaveAttribute('data-variant', 'plain')
    await expect(items).toHaveLength(2)
    for (const item of items) {
      await expect(item.getBoundingClientRect().height).toBe(32)
    }
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  render: () => (
    <RecordGroup title="Tarefas" variant="inset">
      <Checklist
        ariaLabel="Lista de tarefas"
        items={[
          { completed: true, id: 'extracts', title: 'Baixar extratos de 2024' },
          { completed: false, id: 'appeal', title: 'Redigir contestação' },
        ]}
        locale="pt-BR"
        newItemTitle=""
        onCreate={ignore}
        onItemCompletionChange={ignore}
        onItemMove={ignore}
        onItemRename={ignore}
        onNewItemTitleChange={ignore}
        variant="plain"
      />
    </RecordGroup>
  ),
  tags: ['!dev', '!autodocs'],
}

export const ButtonLinkFillsTheCard: Story = {
  decorators: [RecordGroupCanvas],
  play: async ({ canvasElement }) => {
    const group = regionOf(canvasElement, 'Documentos')
    const link = group.querySelector<HTMLElement>(
      '[data-slot="record-group-link"]',
    )
    const item = link?.closest('li') as HTMLElement
    const offset = -Number.parseFloat(
      getComputedStyle(link as HTMLElement).marginLeft,
    )
    const row = (link as HTMLElement).getBoundingClientRect()
    const edge = item.getBoundingClientRect()

    await expect(link?.tagName).toBe('BUTTON')
    await expect(offset).toBeGreaterThan(0)
    await expect(Math.round(row.right)).toBe(Math.round(edge.right + offset))
    await expect(Math.round(row.left)).toBe(Math.round(edge.left - offset))
  },
  render: () => (
    <RecordGroup title="Documentos" variant="card">
      <ul>
        <li>
          <RecordGroupLink
            leading={<ReceiptIcon aria-hidden />}
            meta="15/10/2026"
            render={<button type="button" />}
          >
            contrato-assinado.pdf
          </RecordGroupLink>
        </li>
      </ul>
    </RecordGroup>
  ),
  tags: ['!dev', '!autodocs'],
}

export const Anatomy: Story = {
  ...anatomyDefaults,
  play: async ({ canvasElement }) => {
    await expect(slotsOf(canvasElement, 'record-group-')).toEqual([
      'record-group-header',
      'record-group-actions',
      'record-group-content',
      'record-group-footer',
    ])
    const footer = widthOf(canvasElement, '[data-slot="record-group-footer"]')
    await expect(footer).toBeCloseTo(
      widthOf(canvasElement, '[data-slot="record-group-header"]'),
      1,
    )
    await expect(footer).toBeCloseTo(
      widthOf(canvasElement, '[data-slot="collapsible-panel"] > :first-child'),
      1,
    )
  },
  render: () => (
    <RecordGroup
      actions={<Slot name="actions" />}
      footer={<Slot name="footer" />}
      title={<Slot name="title" />}
    >
      <Slot name="children" />
    </RecordGroup>
  ),
  tags: ['!dev', '!autodocs'],
}

export const RowAnatomy: Story = {
  ...anatomyDefaults,
  play: async ({ canvasElement }) => {
    for (const row of rowsOf(canvasElement)) {
      await expect(row.tagName).toBe('DL')
      await expect(
        [...row.querySelectorAll('[data-slot^="record-group-row-"]')].map(
          (node) => node.tagName,
        ),
      ).toEqual(['DT', 'DD'])
    }
  },
  render: () => (
    <RecordGroup title="RecordGroup">
      <RecordGroupRow label={<Slot name="label" />} leading={<IconSlot />}>
        <Slot name="children" />
      </RecordGroupRow>
      <RecordGroupRow align="between" label={<Slot name="label" />}>
        <Slot name="children" />
      </RecordGroupRow>
    </RecordGroup>
  ),
  tags: ['!dev', '!autodocs'],
}

export const ItemAnatomy: Story = {
  ...anatomyDefaults,
  play: async ({ canvasElement }) => {
    for (const item of canvasElement.querySelectorAll(
      '[data-slot="record-group-item"]',
    )) {
      await expect(slotsOf(item, 'record-group-item-')).toEqual([
        'record-group-item-title',
        'record-group-item-trailing',
      ])
    }
  },
  render: () => (
    <RecordGroup title="RecordGroup">
      {['first', 'second'].map((key) => (
        <RecordGroupItem
          key={key}
          leading={<IconSlot />}
          title={<Slot name="title" />}
        >
          <Slot name="children" />
        </RecordGroupItem>
      ))}
    </RecordGroup>
  ),
  tags: ['!dev', '!autodocs'],
}

export const LinkAnatomy: Story = {
  ...anatomyDefaults,
  play: async ({ canvasElement }) => {
    for (const link of canvasElement.querySelectorAll(
      '[data-slot="record-group-link"]',
    )) {
      await expect(slotsOf(link, 'record-group-link-')).toEqual([
        'record-group-link-name',
        'record-group-link-meta',
      ])
    }
  },
  render: () => (
    <RecordGroup title="RecordGroup">
      {['first', 'second'].map((key) => (
        <RecordGroupLink
          href={`#/${key}`}
          key={key}
          leading={<IconSlot />}
          meta={<Slot name="meta" />}
        >
          <Slot name="children" />
        </RecordGroupLink>
      ))}
    </RecordGroup>
  ),
  tags: ['!dev', '!autodocs'],
}

export const SubgroupAnatomy: Story = {
  ...anatomyDefaults,
  play: async ({ canvasElement }) => {
    await expect(slotsOf(canvasElement, 'record-group-subgroup')).toEqual([
      'record-group-subgroup',
      'record-group-subgroup-count',
      'record-group-subgroup-meta',
      'record-group-subgroup-content',
    ])
  },
  render: () => (
    <RecordGroup title="RecordGroup">
      <RecordGroupSubgroup
        count="count"
        defaultOpen
        meta={<Slot name="meta" />}
        title={<Slot name="title" />}
      >
        <Slot name="children" />
      </RecordGroupSubgroup>
    </RecordGroup>
  ),
  tags: ['!dev', '!autodocs'],
}

export const MetricAnatomy: Story = {
  ...anatomyDefaults,
  play: async ({ canvasElement }) => {
    for (const metric of canvasElement.querySelectorAll(
      '[data-slot="record-group-metric"]',
    )) {
      await expect(slotsOf(metric, 'record-group-metric-')).toEqual([
        'record-group-metric-value',
        'record-group-metric-target',
        'record-group-metric-progress',
      ])
    }
  },
  render: () => (
    <RecordGroup title="RecordGroup">
      <RecordGroupMetrics>
        {['First', 'Second'].map((name) => (
          <RecordGroupMetric
            icon={<IconSlot />}
            key={name}
            label={`${name} label`}
            progress={0.6}
            target={<Slot name="target" />}
            value={<Slot name="value" />}
          />
        ))}
      </RecordGroupMetrics>
    </RecordGroup>
  ),
  tags: ['!dev', '!autodocs'],
}

export const ActionNamedByTheLabelOnly: Story = {
  render: () => <RecordGroupAction icon={PlusIcon} label="Add property" />,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Add property',
    })

    await expect(button).toHaveAttribute('aria-label', 'Add property')
    await expect(button.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    await expect(button.textContent).toBe('')
  },
  tags: ['!dev', '!autodocs'],
}

export const ActionClicksUnlessDisabled: Story = {
  render: () => <DisableAfterFirstClick />,
  play: async ({ canvasElement }) => {
    add.mockClear()
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: 'Add property' })

    await userEvent.click(button)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Disable action' }),
    )
    fireEvent.click(canvas.getByRole('button', { name: 'Add property' }))

    await expect(add).toHaveBeenCalledTimes(1)
  },
  tags: ['!dev', '!autodocs'],
}

export const ActivityRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
    const titles = canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="record-group-item-title"]',
    )
    const long = titles[3] as HTMLElement
    const time = long.parentElement?.querySelector('time') as HTMLElement
    await expect(long.scrollWidth).toBeGreaterThan(long.clientWidth)
    await expect(time.scrollWidth).toBeLessThanOrEqual(time.clientWidth)
  },
  render: () =>
    stack(
      <>
        <activity.ActivityGroup title="Atividades" variant="plain" />
        <activity.PhaseHistoryGroup
          title="Histórico de fases"
          variant="plain"
        />
        <activity.FilteredActivityGroup
          title="Atividades com filtro"
          variant="plain"
        />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const AffiliationsRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
  },
  render: () =>
    stack(
      <>
        <affiliations.AffiliationsGroup
          links={affiliations.people}
          title="Pessoas"
          variant="plain"
        />
        <affiliations.AffiliationsGroup
          links={affiliations.companies}
          title="Empresas"
          variant="plain"
        />
        <affiliations.AffiliationsMenuGroup
          title="Pessoas com filtro"
          variant="plain"
          withFilter
        />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const CourtRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
  },
  render: () =>
    stack(
      <>
        <court.CourtGroup title="Tribunal" variant="plain" />
        <court.CourtPropertiesGroup
          title="Tribunal detalhado"
          variant="plain"
        />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const DocumentsRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
    const long = canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="record-group-link"]',
    )[2] as HTMLElement
    const name = long.querySelector(
      '[data-slot="record-group-link-name"]',
    ) as HTMLElement
    const linkMeta = long.querySelector(
      '[data-slot="record-group-link-meta"]',
    ) as HTMLElement
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth)
    await expect(linkMeta.scrollWidth).toBeLessThanOrEqual(linkMeta.clientWidth)

    for (const trailing of canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="record-group-item-trailing"]',
    )) {
      const [label, button] = [...trailing.children] as HTMLElement[]
      await expect(
        (button as HTMLElement).getBoundingClientRect().left -
          (label as HTMLElement).getBoundingClientRect().right,
      ).toBeCloseTo(4, 0)
    }
  },
  render: () =>
    stack(
      <>
        <documents.DocumentsGroup
          entries={documents.files}
          title="Arquivos"
          variant="plain"
        />
        <documents.DocumentsGroup
          entries={documents.resources}
          title="Recursos"
          variant="plain"
        />
        <documents.DocumentsMenuGroup
          title="Arquivos com menu"
          variant="plain"
        />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const EventsRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
  },
  render: () =>
    stack(
      <>
        <events.EventsGroup title="Eventos" variant="plain" />
        <events.EventsMenuGroup title="Eventos com menu" variant="plain" />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const FeedRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
  },
  render: () =>
    stack(
      <>
        <feed.FeedGroup title="Publicações e andamentos" variant="plain" />
        <feed.FilteredFeedGroup
          title="Publicações e andamentos com filtro"
          variant="plain"
        />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const FinanceRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
  },
  render: () =>
    stack(
      <>
        <finance.SummaryGroup title="Honorários" variant="plain" />
        <finance.EntriesGroup title="Lançamentos" variant="plain" />
        <finance.EntriesMenuGroup
          title="Lançamentos com filtro e menu"
          variant="plain"
          withFilter
        />
        <finance.InstallmentsGroup title="Parcelas" variant="plain" />
        <finance.ExpensesGroup title="Despesas" variant="plain" />
        <finance.GroupedFinance title="Financeiro" variant="plain" />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const MatterRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
  },
  render: () => <matter.MatterGroup title="Processo" variant="plain" />,
  tags: ['!dev', '!autodocs'],
}

export const PartiesRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
  },
  render: () =>
    stack(
      <>
        <parties.PartiesGroup title="Partes" variant="plain" />
        <parties.PartiesMenuGroup
          title="Partes com filtro"
          variant="plain"
          withFilter
        />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const RelationsRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
  },
  render: () =>
    stack(
      <>
        <relations.RelationsGroup title="Vínculos" variant="plain" />
        <relations.ProceedingsGroup
          title="Vínculos do processo"
          variant="plain"
        />
        <relations.RelationsMenuGroup
          title="Vínculos com menu"
          variant="plain"
        />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const ServiceRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
  },
  render: () =>
    stack(
      <>
        <service.ServiceGroup title="Atendimento" variant="plain" />
        <service.EntriesGroup title="Atendimentos" variant="plain" />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const TasksRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
  },
  render: () =>
    stack(
      <>
        <tasks.TasksGroup title="Tarefas com menu" variant="plain" withMenu />
        <tasks.AgendaGroup title="Agenda" variant="plain" />
        <tasks.ProcessTodoGroup title="Prazos e tarefas" variant="plain" />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const TimesheetRowsFit: Story = {
  ...arrangementsDefaults,
  play: async ({ canvasElement }) => {
    await expectRowsFit(canvasElement)
    const longTitle = canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="record-group-item-title"]',
    )[2] as HTMLElement
    await expect(longTitle.scrollWidth).toBeGreaterThan(longTitle.clientWidth)
  },
  render: () =>
    stack(
      <>
        <timesheet.SummaryGroup title="Horas" variant="plain" />
        <timesheet.EntriesGroup title="Lançamentos de horas" variant="plain" />
      </>,
    ),
  tags: ['!dev', '!autodocs'],
}

export const DividerSplitsChildrenAcrossTheContent: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroup title="Financeiro">
        <RecordGroupSubgroup defaultOpen meta={1} title="Honorários">
          <RecordGroupRow label="Recebido">R$ 7.500,00</RecordGroupRow>
        </RecordGroupSubgroup>
        <RecordGroupDivider />
        <RecordGroupSubgroup meta={2} title="Despesas">
          <RecordGroupRow label="Total">R$ 720,40</RecordGroupRow>
        </RecordGroupSubgroup>
      </RecordGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const divider = within(canvasElement).getByRole('separator')
    const content = canvasElement.querySelector(
      '[data-slot="record-group-content"]',
    ) as HTMLElement

    await expect(divider.parentElement).toBe(content)
    await expect(divider).toHaveAttribute('aria-orientation', 'horizontal')
    await expect(divider).toHaveAttribute('data-record-group-divider')
    await expect(divider.getBoundingClientRect().height).toBe(1)
    await expect(divider.getBoundingClientRect().width).toBe(
      content.getBoundingClientRect().width,
    )
    await expect(divider.tabIndex).toBe(-1)
    await expect(
      [...content.children].map((child) =>
        child.getAttribute('data-slot') === 'record-group-subgroup'
          ? 'subgroup'
          : 'divider',
      ),
    ).toEqual(['subgroup', 'divider', 'subgroup'])
  },
  tags: ['!dev', '!autodocs'],
}

export const DividerMergesClassName: Story = {
  render: () => <RecordGroupDivider className="extra" />,
  play: async ({ canvasElement }) => {
    const divider = within(canvasElement).getByRole('separator')

    await expect(divider.className).toContain('extra')
    await expect(divider.className).toContain('my-1')
  },
  tags: ['!dev', '!autodocs'],
}

export const FilterTrigger: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'With no active filter the trigger is an icon button named by `label` alone, closed and with its icon hidden from assistive technology.',
      },
    },
  },
  render: () => <RecordGroupFilter label="Filtrar" />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Filtrar',
    })

    await expect(trigger.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(trigger).not.toHaveAttribute('data-active')
  },
  tags: ['!dev', '!autodocs'],
}

export const FilterParts: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each part renders only with its props: a sort alone shows the sort submenu and no filter section or Clear filters, since there is nothing to clear.',
      },
    },
  },
  render: () => (
    <RecordGroupFilter
      clearLabel="Limpar filtros"
      label="Filtrar"
      sortLabel="Ordenar"
      sortOptions={sortOptions}
      sortValue="asc"
    />
  ),
  play: async ({ canvasElement }) => {
    const popup = await openPopup(canvasElement)

    await expect(
      popup.getByRole('menuitem', { name: /^Ordenar/ }),
    ).toHaveTextContent('OrdenarMais próximo')
    await expect(popup.queryByRole('group', { name: 'Filtros' })).toBeNull()
    await expect(
      popup.queryByRole('menuitem', { name: 'Limpar filtros' }),
    ).toBeNull()
    await userEvent.keyboard('{Escape}')
  },
  tags: ['!dev', '!autodocs'],
}

export const FilterSubmenus: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The `ViewSettings` popover: the Filtros section holds one submenu per field, whose all item stays checked while the field selects nothing. Checking an option reports the values by field id, counts it on the trigger (`Filtrar (1)`) and enables Clear filters, which empties every field and keeps the menu open.',
      },
    },
  },
  render: () => <ControlledFilter />,
  play: async ({ canvasElement }) => {
    onFilterValuesChange.mockClear()
    const popup = await openPopup(canvasElement)

    await expect(popup.getByRole('group', { name: 'Filtros' })).toBeVisible()
    await expect(
      popup.getByRole('menuitem', { name: 'Limpar filtros' }),
    ).toHaveAttribute('aria-disabled', 'true')

    const kind = await openSubmenu(popup, 'Tipo', {
      name: 'Todos os tipos',
      role: 'menuitemcheckbox',
    })
    await expect(
      kind.getByRole('menuitemcheckbox', { name: 'Todos os tipos' }),
    ).toBeChecked()
    await userEvent.click(
      kind.getByRole('menuitemcheckbox', { name: 'Prazos' }),
    )
    await expect(onFilterValuesChange).toHaveBeenLastCalledWith({
      kind: ['deadline'],
    })
    await expect(
      kind.getByRole('menuitemcheckbox', { name: 'Todos os tipos' }),
    ).not.toBeChecked()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Filtrar (1)' }),
    ).toHaveAttribute('data-active', 'true')

    await userEvent.keyboard('{Escape}')
    const clear = popup.getByRole('menuitem', { name: 'Limpar filtros' })
    await expect(clear).not.toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(clear)
    await expect(onFilterValuesChange).toHaveBeenLastCalledWith({})
    await expect(
      within(canvasElement).getByRole('button', { name: 'Filtrar' }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
  },
  tags: ['!dev', '!autodocs'],
}

export const FilterSort: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The sort submenu shows the current option after its label, as `ViewSettingsSubmenu` does, and reports the chosen value; `Escape` closes the popover and returns focus to the trigger.',
      },
    },
  },
  render: () => <ControlledFilter />,
  play: async ({ canvasElement }) => {
    onSortChange.mockClear()
    const popup = await openPopup(canvasElement)

    await expect(
      popup.getByRole('menuitem', { name: /^Ordenar/ }),
    ).toHaveTextContent('OrdenarMais próximo')
    const sort = await openSubmenu(popup, /^Ordenar/, {
      name: 'Mais próximo',
      role: 'menuitemradio',
    })
    await userEvent.click(
      sort.getByRole('menuitemradio', { name: 'Mais distante' }),
    )
    await expect(onSortChange).toHaveBeenCalledWith('desc')

    await userEvent.keyboard('{Escape}{Escape}')
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Filtrar',
    })
    await waitFor(() => expect(trigger).toHaveFocus())
  },
  tags: ['!dev', '!autodocs'],
}

export const TogglesFromTheTitle: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = groupCollapseTriggerOf(canvasElement)

    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.queryByText('Body')).not.toBeNull()

    await userEvent.click(trigger)

    await waitFor(() => expect(canvas.queryByText('Body')).toBeNull())
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(trigger.hasAttribute('data-panel-open')).toBe(false)

    await userEvent.click(trigger)

    await waitFor(() => expect(canvas.queryByText('Body')).not.toBeNull())
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(trigger.hasAttribute('data-panel-open')).toBe(true)
  },
  tags: ['!dev', '!autodocs'],
}

export const DefaultOpenFalseStartsClosed: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    await expect(within(canvasElement).queryByText('Body')).toBeNull()
  },
  args: { ...groupCollapseDefaults.args, defaultOpen: false },
  tags: ['!dev', '!autodocs'],
}

export const ReportsOpenChangeWhenUncontrolled: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    openChange.mockClear()

    await userEvent.click(groupCollapseTriggerOf(canvasElement))
    await waitFor(() =>
      expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
        'aria-expanded',
        'false',
      ),
    )

    await expect(openChanges()).toEqual([false])
  },
  args: { ...groupCollapseDefaults.args, onOpenChange: openChange },
  tags: ['!dev', '!autodocs'],
}

export const ControlledFollowsOpenAndOnlyReports: Story = {
  ...groupCollapseDefaults,
  render: () => (
    <Steps
      steps={[
        { onOpenChange: openChange, open: false },
        { onOpenChange: openChange, open: true },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    openChange.mockClear()
    const canvas = within(canvasElement)

    await expect(canvas.queryByText('Body')).toBeNull()

    await userEvent.click(groupCollapseTriggerOf(canvasElement))

    await expect(openChanges()).toEqual([true])
    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'false',
    )

    await nextStep(canvasElement)

    await waitFor(() => expect(canvas.queryByText('Body')).not.toBeNull())
    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyStartsClosedAndMarksTheGroup: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole('region', {
      name: 'Details',
    })

    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    await expect(region).toHaveAttribute('data-empty', 'true')
  },
  args: { ...groupCollapseDefaults.args, empty: true },
  tags: ['!dev', '!autodocs'],
}

export const EmptyMarkerStaysWhileOpened: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(groupCollapseTriggerOf(canvasElement))

    await waitFor(() => expect(canvas.queryByText('Body')).not.toBeNull())
    await expect(
      canvas.getByRole('region', { name: 'Details' }),
    ).toHaveAttribute('data-empty', 'true')
  },
  args: { ...groupCollapseDefaults.args, empty: true },
  tags: ['!dev', '!autodocs'],
}

export const NotEmptyIsNotMarked: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement)
        .getByRole('region', { name: 'Details' })
        .hasAttribute('data-empty'),
    ).toBe(false)
  },
  tags: ['!dev', '!autodocs'],
}

export const FooterFollowsBodyOfOpenedEmptyGroup: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvasElement.querySelector('[data-slot="record-group-footer"]'),
    ).toBeNull()

    await userEvent.click(groupCollapseTriggerOf(canvasElement))

    await waitFor(() => expect(canvas.queryByText('Footer')).not.toBeNull())
    const panel = canvasElement.querySelector('[data-slot="collapsible-panel"]')
    await expect(
      [...(panel?.children ?? [])].map((child) =>
        child.getAttribute('data-slot'),
      ),
    ).toEqual(['record-group-content', 'record-group-footer'])
    await expect(canvas.queryByText('Body')).not.toBeNull()
  },
  args: { ...groupCollapseDefaults.args, empty: true, footer: <p>Footer</p> },
  tags: ['!dev', '!autodocs'],
}

export const EmptyFlipOpensWithoutOpenChange: Story = {
  ...groupCollapseDefaults,
  render: () => (
    <Steps
      steps={[
        { empty: true, onOpenChange: openChange },
        { empty: false, onOpenChange: openChange },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    openChange.mockClear()

    await nextStep(canvasElement)

    await waitFor(() =>
      expect(within(canvasElement).queryByText('Body')).not.toBeNull(),
    )
    await expect(openChanges()).toEqual([])
  },
  tags: ['!dev', '!autodocs'],
}

export const ControlledOpenWinsOverEmpty: Story = {
  ...groupCollapseDefaults,
  render: () => (
    <Steps
      steps={[
        { empty: true, open: true },
        { empty: false, open: false },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await expect(canvas.queryByText('Body')).not.toBeNull()

    await nextStep(canvasElement)

    await waitFor(() => expect(canvas.queryByText('Body')).toBeNull())
    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyFlipToTrueLeavesOpenState: Story = {
  ...groupCollapseDefaults,
  render: () => <Steps steps={[{ empty: false }, { empty: true }]} />,
  play: async ({ canvasElement }) => {
    await nextStep(canvasElement)

    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await expect(within(canvasElement).queryByText('Body')).not.toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyFlipOpensAndKeepsManualCollapse: Story = {
  ...groupCollapseDefaults,
  render: () => (
    <Steps
      steps={[
        { empty: true },
        { empty: false },
        { children: <p>Body changed</p>, empty: false },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'false',
    )

    await nextStep(canvasElement)

    await waitFor(() => expect(canvas.queryByText('Body')).not.toBeNull())
    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'true',
    )

    await userEvent.click(groupCollapseTriggerOf(canvasElement))
    await waitFor(() => expect(canvas.queryByText('Body')).toBeNull())

    await nextStep(canvasElement)

    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    await expect(canvas.queryByText('Body changed')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const ManualCollapseSurvivesParentRerender: Story = {
  ...groupCollapseDefaults,
  render: () => <Steps steps={[{ empty: false }, { empty: false }]} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(groupCollapseTriggerOf(canvasElement))
    await waitFor(() =>
      expect(within(canvasElement).queryByText('Body')).toBeNull(),
    )

    await nextStep(canvasElement)

    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const ControlledEmptyFlipLeavesInternalState: Story = {
  ...groupCollapseDefaults,
  render: () => (
    <Steps
      steps={[
        { empty: true, open: true },
        { empty: false, open: true },
        { empty: false },
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    await nextStep(canvasElement)
    await nextStep(canvasElement)

    await expect(groupCollapseTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const ActionsStayOutsideTheTriggerWhenClosed: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(groupCollapseTriggerOf(canvasElement))
    await waitFor(() => expect(canvas.queryByText('Body')).toBeNull())

    const add = canvas.getByRole('button', { name: 'Add' })
    await expect(groupCollapseTriggerOf(canvasElement).contains(add)).toBe(
      false,
    )
  },
  args: {
    ...groupCollapseDefaults.args,
    actions: <button type="button">Add</button>,
  },
  tags: ['!dev', '!autodocs'],
}

export const ClosedFooterLeavesTheDocument: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('button', { name: 'Save' })).not.toBeNull()

    await userEvent.click(groupCollapseTriggerOf(canvasElement))

    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: 'Save' })).toBeNull(),
    )
    await expect(
      canvasElement.querySelector('[data-slot="record-group-footer"]'),
    ).toBeNull()
    await expect(canvas.queryByText('Save')).toBeNull()
  },
  args: {
    ...groupCollapseDefaults.args,
    footer: <button type="button">Save</button>,
  },
  tags: ['!dev', '!autodocs'],
}

export const DefaultOpenFalseStartsWithoutFooter: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).queryByRole('button', { name: 'Save' }),
    ).toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="record-group-footer"]'),
    ).toBeNull()
  },
  args: {
    ...groupCollapseDefaults.args,
    defaultOpen: false,
    footer: <button type="button">Save</button>,
  },
  tags: ['!dev', '!autodocs'],
}

export const NotCollapsibleShowsTheBody: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heading = canvas.getByRole('heading', { level: 2, name: 'Details' })
    const rows = canvasElement.querySelector(
      '[data-slot="record-group-content"]',
    ) as HTMLElement

    await expect(canvas.getByRole('region', { name: 'Details' })).toBeVisible()
    await expect(canvas.queryByRole('button')).toBeNull()
    await expect(heading.querySelector('svg')).toBeNull()
    await expect(canvas.getByText('Body')).toBeVisible()
    await expect(canvas.getByText('Footer')).toBeVisible()
    await expect(rows.getBoundingClientRect().left).toBeCloseTo(
      heading.getBoundingClientRect().left,
      0,
    )
  },
  args: {
    ...groupCollapseDefaults.args,
    collapsible: false,
    footer: <p>Footer</p>,
  },
  tags: ['!dev', '!autodocs'],
}

export const WithoutTitleRendersOnlyTheBody: Story = {
  ...groupCollapseDefaults,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvasElement.querySelector(
      '[data-slot="record-group"]',
    ) as HTMLElement

    await expect(canvas.queryByRole('heading')).toBeNull()
    await expect(canvas.queryByRole('region')).toBeNull()
    await expect(group).not.toHaveAttribute('aria-labelledby')
    await expect(
      group.querySelector('[data-slot="record-group-header"]'),
    ).toBeNull()
    await expect(canvas.getByText('Body')).toBeVisible()
  },
  args: { ...groupCollapseDefaults.args, collapsible: false, title: undefined },
  tags: ['!dev', '!autodocs'],
}

export const RegionNamedByTitle: Story = {
  ...groupLayoutDefaults,
  play: async ({ canvasElement }) => {
    const region = regionOf(canvasElement, 'Details')

    await expect(region.tagName).toBe('SECTION')
    await expect(region).toHaveAttribute('data-slot', 'record-group')
    await expect(region.querySelector('h2')?.textContent).toBe('Details')
  },
  tags: ['!dev', '!autodocs'],
}

export const ActionsAndFooterOnlyWhenPassed: Story = {
  ...groupLayoutDefaults,
  render: () => (
    <div className="flex w-96 flex-col gap-4">
      <RecordGroup title="Details">
        <p>Body</p>
      </RecordGroup>
      <RecordGroup
        actions={<button type="button">Add</button>}
        footer={<p>Footer</p>}
        title="With slots"
      >
        <p>Body</p>
      </RecordGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const bare = regionOf(canvasElement, 'Details')
    const full = regionOf(canvasElement, 'With slots')

    await expect(groupLayoutSlotIn(bare, 'record-group-actions')).toBeNull()
    await expect(groupLayoutSlotIn(bare, 'record-group-footer')).toBeNull()
    await expect(groupLayoutSlotIn(full, 'record-group-actions')).not.toBeNull()
    await expect(
      groupLayoutSlotIn(full, 'record-group-footer')?.textContent,
    ).toBe('Footer')
  },
  tags: ['!dev', '!autodocs'],
}

export const ActionsSpreadToTheEndByDefault: Story = {
  ...groupLayoutDefaults,
  play: async ({ canvasElement }) => {
    const header = groupLayoutSlotIn(canvasElement, 'record-group-header')

    await expect(header).toHaveAttribute('data-actions-align', 'between')
    await expect(classesOf(header)).toContain('justify-between')
  },
  args: {
    ...groupLayoutDefaults.args,
    actions: <button type="button">Add</button>,
  },
  tags: ['!dev', '!autodocs'],
}

export const ActionsRightAfterTheTitleAtStart: Story = {
  ...groupLayoutDefaults,
  play: async ({ canvasElement }) => {
    const header = groupLayoutSlotIn(canvasElement, 'record-group-header')
    const classes = classesOf(header)

    await expect(header).toHaveAttribute('data-actions-align', 'start')
    await expect(classes).toContain('justify-start')
    await expect(classes).toContain('gap-2')
    await expect(classes).not.toContain('justify-between')
    await expect([...header.children].map((child) => child.tagName)).toEqual([
      'H2',
      'DIV',
    ])
  },
  args: {
    ...groupLayoutDefaults.args,
    actions: <button type="button">Add</button>,
    actionsAlign: 'start',
  },
  tags: ['!dev', '!autodocs'],
}

export const FooterAfterTheRowsInsideThePanel: Story = {
  ...groupLayoutDefaults,
  play: async ({ canvasElement }) => {
    const panel = groupLayoutSlotIn(canvasElement, 'collapsible-panel')

    await expect(
      [...panel.children].map((child) => child.getAttribute('data-slot')),
    ).toEqual(['record-group-content', 'record-group-footer'])
  },
  args: { ...groupLayoutDefaults.args, footer: <p>Footer</p> },
  tags: ['!dev', '!autodocs'],
}

export const PlainByDefaultWithDataVariant: Story = {
  ...groupLayoutDefaults,
  render: () => (
    <div className="flex w-96 flex-col gap-4">
      <RecordGroup title="Details">
        <p>Body</p>
      </RecordGroup>
      <RecordGroup title="Card details" variant="card">
        <p>Body</p>
      </RecordGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(regionOf(canvasElement, 'Details')).toHaveAttribute(
      'data-variant',
      'plain',
    )
    await expect(regionOf(canvasElement, 'Card details')).toHaveAttribute(
      'data-variant',
      'card',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const CardWrapsHeaderContentAndFooter: Story = {
  ...groupLayoutDefaults,
  play: async ({ canvasElement }) => {
    const region = regionOf(canvasElement, 'Details')
    const card = region.firstElementChild as HTMLElement

    await expect(region).toHaveAttribute('data-slot', 'record-group')
    await expect(region.children).toHaveLength(1)
    await expect(card).toHaveAttribute('data-slot', 'card')
    for (const slot of [
      'record-group-header',
      'record-group-content',
      'record-group-footer',
    ]) {
      await expect(groupLayoutSlotIn(card, slot)).not.toBeNull()
    }
  },
  args: { ...groupLayoutDefaults.args, footer: <p>Footer</p>, variant: 'card' },
  tags: ['!dev', '!autodocs'],
}

export const OnlyInsetKeepsTheHeaderGap: Story = {
  ...groupLayoutDefaults,
  render: () => <EveryVariant />,
  play: async ({ canvasElement }) => {
    for (const variant of groupLayoutVariants) {
      await expect(
        classesOf(regionOf(canvasElement, titles[variant])).includes('gap-1'),
      ).toBe(variant === 'inset')
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const OnlyInsetPadsTheHeader: Story = {
  ...groupLayoutDefaults,
  render: () => <EveryVariant />,
  play: async ({ canvasElement }) => {
    for (const variant of groupLayoutVariants) {
      const header = groupLayoutSlotIn(
        regionOf(canvasElement, titles[variant]),
        'record-group-header',
      )

      await expect(classesOf(header).includes('px-1')).toBe(variant === 'inset')
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const OnlyPlainDropsTheTriggerPadding: Story = {
  ...groupLayoutDefaults,
  render: () => <EveryVariant />,
  play: async ({ canvasElement }) => {
    for (const variant of groupLayoutVariants) {
      const trigger = within(canvasElement).getByRole('button', {
        name: titles[variant],
      })

      await expect(classesOf(trigger).includes('px-1')).toBe(
        variant !== 'plain',
      )
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const OnlyPlainPacksTheRows: Story = {
  ...groupLayoutDefaults,
  render: () => <EveryVariant />,
  play: async ({ canvasElement }) => {
    const roomy = ['px-1']
    const hoverOffset = '[--record-group-hover-offset:calc(var(--spacing)*2)]'
    const rowHeight = '[--record-group-row-height:calc(var(--spacing)*8)]'

    for (const variant of groupLayoutVariants) {
      const classes = classesOf(
        groupLayoutSlotIn(
          regionOf(canvasElement, titles[variant]),
          'record-group-content',
        ),
      )

      for (const roomyClass of roomy) {
        await expect(classes.includes(roomyClass)).toBe(variant !== 'plain')
      }
      await expect(
        classes.some((name) => name.includes('--record-group-row-padding')),
      ).toBe(false)
      await expect(classes).toContain(hoverOffset)
      await expect(classes).toContain(rowHeight)
      await expect(classes).toContain('gap-[var(--record-group-row-gap,0px)]')
      await expect(classes).toContain(
        '[--record-group-row-gap:calc(var(--spacing)*1)]',
      )
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const InsetAndCardShareTheRowBox: Story = {
  ...groupLayoutDefaults,
  render: () => <EveryVariant />,
  play: async ({ canvasElement }) => {
    const contentClasses = (variant: 'card' | 'inset') =>
      classesOf(
        groupLayoutSlotIn(
          regionOf(canvasElement, titles[variant]),
          'record-group-content',
        ),
      ).sort()

    await expect(contentClasses('inset')).toEqual(contentClasses('card'))
  },
  tags: ['!dev', '!autodocs'],
}

export const PlainDrawsNoCard: Story = {
  ...groupLayoutDefaults,
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-slot="card"]')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const CardAndInsetShellsAreFlatMutedPanels: Story = {
  ...groupLayoutDefaults,
  render: () => <EveryVariant />,
  play: async ({ canvasElement }) => {
    for (const variant of ['card', 'inset'] as const) {
      const classes = classesOf(
        groupLayoutSlotIn(regionOf(canvasElement, titles[variant]), 'card'),
      )

      for (const shellClass of [
        'bg-muted/72',
        'p-3',
        'shadow-none',
        'before:hidden',
      ]) {
        await expect(classes).toContain(shellClass)
      }
      for (const cardClass of ['bg-card', 'shadow-(shadow:--card-shadow)']) {
        await expect(classes).not.toContain(cardClass)
      }
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const InsetFramesOnlyTheContent: Story = {
  ...groupLayoutDefaults,
  play: async ({ canvasElement }) => {
    const region = regionOf(canvasElement, 'Details')
    const content = groupLayoutSlotIn(region, 'record-group-content')
    const header = groupLayoutSlotIn(region, 'record-group-header')

    await expect(region).toHaveAttribute('data-variant', 'inset')
    await expect(region.className).not.toContain('border')
    const card = content.parentElement as HTMLElement
    const footer = groupLayoutSlotIn(region, 'record-group-footer')

    await expect(card).toHaveAttribute('data-slot', 'card')
    await expect(region.querySelectorAll('[data-slot="card"]')).toHaveLength(1)
    await expect(card.children).toHaveLength(1)
    await expect(card.firstElementChild).toBe(content)
    await expect(card.contains(header)).toBe(false)
    await expect(card.contains(footer)).toBe(false)
    await expect(region.contains(footer)).toBe(true)
    await expect(content.className).not.toContain('rounded')
    await expect(content.className).not.toContain('divide')
    await expect(content.className).not.toContain('after:')
  },
  args: {
    ...groupLayoutDefaults.args,
    footer: <p>Footer</p>,
    variant: 'inset',
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyDropsPaddingAndCentering: Story = {
  ...groupLayoutDefaults,
  render: () => <EveryVariant empty />,
  play: async ({ canvasElement }) => {
    for (const variant of groupLayoutVariants) {
      const region = regionOf(canvasElement, titles[variant])

      await userEvent.click(
        within(region).getByRole('button', { name: titles[variant] }),
      )
      const content = await waitFor(() => {
        const found = groupLayoutSlotIn(region, 'record-group-content')
        expect(found).not.toBeNull()
        return found
      })

      const classes = classesOf(content)
      for (const removed of [
        'py-1',
        'py-6',
        'items-center',
        'justify-center',
        'text-center',
      ]) {
        await expect(classes).not.toContain(removed)
      }
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const FullTitleNamesRegionAndTrigger: Story = {
  ...groupLayoutDefaults,
  play: async ({ canvasElement }) => {
    const title =
      'A title long enough that it wraps in the header instead of being cut'
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('region', { name: title })).not.toBeNull()
    await expect(canvas.getByRole('button', { name: title })).not.toBeNull()
  },
  args: {
    ...groupLayoutDefaults.args,
    title:
      'A title long enough that it wraps in the header instead of being cut',
  },
  tags: ['!dev', '!autodocs'],
}

export const EachRowIsItsOwnDescriptionList: Story = {
  ...groupLayoutDefaults,
  render: () => (
    <RecordGroup title="Details">
      <RecordGroupRow label="Owner">Mariana Souza</RecordGroupRow>
      <RecordGroupRow label="Type">Request</RecordGroupRow>
    </RecordGroup>
  ),
  play: async ({ canvasElement }) => {
    const content = groupLayoutSlotIn(canvasElement, 'record-group-content')

    await expect(content.tagName).toBe('DIV')
    await expect([...content.children].map((child) => child.tagName)).toEqual([
      'DL',
      'DL',
    ])
    await expect(
      [...content.children].every(
        (child) =>
          child.getAttribute('data-slot') === 'record-group-row' &&
          child.firstElementChild?.tagName === 'DT' &&
          child.lastElementChild?.tagName === 'DD',
      ),
    ).toBe(true)
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyBodyIsAPlainContainer: Story = {
  ...groupLayoutDefaults,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Details' }),
    )
    await waitFor(() =>
      expect(within(canvasElement).queryByText('Body')).not.toBeNull(),
    )

    const content = groupLayoutSlotIn(canvasElement, 'record-group-content')

    await expect(content.tagName).toBe('DIV')
    await expect(content.querySelector('p')?.textContent).toBe('Body')
  },
  args: { ...groupLayoutDefaults.args, empty: true },
  tags: ['!dev', '!autodocs'],
}

export const ChevronAfterTheTitleAtEnd: Story = {
  ...groupLayoutDefaults,
  render: () => (
    <div className="flex w-96 flex-col gap-4">
      <RecordGroup title="Start">
        <p>Body</p>
      </RecordGroup>
      <RecordGroup chevron="end" title="End">
        <p>Body</p>
      </RecordGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const parts = (name: string) => {
      const trigger = canvas.getByRole('button', { name })
      return {
        icon: trigger.querySelector('svg') as SVGElement,
        title: within(trigger).getByText(name),
        trigger,
      }
    }

    const start = parts('Start')
    await expect(start.icon.getBoundingClientRect().right).toBeLessThanOrEqual(
      start.title.getBoundingClientRect().left,
    )

    const end = parts('End')
    await expect(end.icon.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      end.title.getBoundingClientRect().right,
    )
    await expect(end.title.getBoundingClientRect().left).toBeCloseTo(
      start.title.getBoundingClientRect().left -
        start.icon.getBoundingClientRect().width -
        4,
      0,
    )

    await userEvent.click(end.trigger)
    await waitFor(() =>
      expect(end.trigger).toHaveAttribute('aria-expanded', 'false'),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const ItemTitleTruncatesBesideTheControl: Story = {
  ...itemsDefaults,
  play: async ({ canvasElement }) => {
    await expectItemsFit(
      within(canvasElement).getByRole('region', { name: 'Parcelas' }),
    )
  },
  render: () => <InstallmentsGroup editable />,
  tags: ['!dev', '!autodocs'],
}

export const ItemTrailingSelectStaysOperable: Story = {
  ...itemsDefaults,
  play: async ({ canvasElement }) => {
    const statuses = within(canvasElement).getByRole('region', {
      name: 'Parcelas',
    })

    await userEvent.click(
      within(statuses).getByRole('combobox', {
        name: /^Status da Parcela 2/,
      }),
    )
    await userEvent.click(await screen.findByRole('option', { name: 'Paga' }))
    await waitFor(() =>
      expect(within(statuses).getAllByText('Paga')).toHaveLength(2),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expectItemsFit(statuses)
  },
  render: () => <InstallmentsGroup editable />,
  tags: ['!dev', '!autodocs'],
}

export const ItemTrailingInputStaysOperable: Story = {
  ...itemsDefaults,
  play: async ({ canvasElement }) => {
    const amounts = within(canvasElement).getByRole('region', {
      name: 'Valores',
    })

    await expectItemsFit(amounts)
    const amount = within(amounts).getByRole('textbox', {
      name: 'Valor da Parcela 1',
    })
    await expect(amount).toHaveValue('1.200,00')
    await userEvent.clear(amount)
    await userEvent.type(amount, '950,00')
    await expect(amount).toHaveValue('950,00')
  },
  render: () => <AmountsGroup />,
  tags: ['!dev', '!autodocs'],
}

export const ItemInteractiveRunsOnlyTheTitleAction: StoryObj<{
  onOpen: (id: string) => void
}> = {
  ...itemsDefaults,
  args: { onOpen: fn() },
  play: async ({ args, canvasElement }) => {
    const links = within(canvasElement).getByRole('region', {
      name: 'Parcelas com link',
    })
    const [firstLinkItem] = itemsOf(links) as [HTMLElement]

    await expectItemsFit(links)
    for (const item of itemsOf(links)) {
      await expect(item).toHaveAttribute('data-interactive', 'true')
    }
    await userEvent.click(within(firstLinkItem).getByText('Paga'))
    await expect(args.onOpen).not.toHaveBeenCalled()
    await userEvent.click(
      within(links).getByRole('link', { name: 'Parcela 1' }),
    )
    await expect(args.onOpen).toHaveBeenCalledOnce()
    await expect(args.onOpen).toHaveBeenLastCalledWith('parcela-1')
  },
  render: ({ onOpen }) => (
    <InstallmentsLinkGroup onOpen={onOpen} title="Parcelas com link" />
  ),
  tags: ['!dev', '!autodocs'],
}

export const ItemLeadingTitleAndTrailingInOrder: Story = {
  ...itemsDefaults,
  render: () => (
    <RecordGroupItem leading={<svg aria-hidden="true" />} title="Parcela 1">
      <input aria-label="Valor da Parcela 1" />
    </RecordGroupItem>
  ),
  play: async ({ canvasElement }) => {
    const item = itemOf(canvasElement)

    await expect(item.tagName).toBe('DIV')
    await expect(item.getAttribute('role')).toBeNull()
    await expect(item.firstElementChild?.querySelector('svg')).not.toBeNull()
    await expect(itemsSlotOf(canvasElement, 'title')?.textContent).toBe(
      'Parcela 1',
    )
    await expect(
      itemsSlotOf(canvasElement, 'trailing')?.contains(
        within(canvasElement).getByRole('textbox', {
          name: 'Valor da Parcela 1',
        }),
      ),
    ).toBe(true)
  },
  tags: ['!dev', '!autodocs'],
}

export const ItemLeadingAndTrailingOnlyWhenPassed: Story = {
  ...itemsDefaults,
  render: () => <RecordGroupItem title="Parcela 1" />,
  play: async ({ canvasElement }) => {
    await expect(itemOf(canvasElement).children).toHaveLength(1)
    await expect(itemsSlotOf(canvasElement, 'trailing')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const ItemMergesClassName: Story = {
  ...itemsDefaults,
  render: () => <RecordGroupItem className="extra" title="Parcela 1" />,
  play: async ({ canvasElement }) => {
    const item = itemOf(canvasElement)

    await expect(item.className).toContain('extra')
    await expect(item.className).toContain(
      'min-h-[var(--record-group-row-height,calc(var(--spacing)*8))]',
    )
    await expect(item.className).toContain(
      'px-[var(--record-group-row-padding,0px)]',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const ItemInteractiveHoversTheWholeRow: Story = {
  ...itemsDefaults,
  render: () => (
    <div className="flex flex-col">
      <RecordGroupItem
        interactive
        title={<a href="#/parcela-1">Parcela 1</a>}
      />
      <RecordGroupItem title="Parcela 2" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [interactiveItem, plainItem] = [
      ...canvasElement.querySelectorAll<HTMLElement>(
        '[data-slot="record-group-item"]',
      ),
    ] as [HTMLElement, HTMLElement]

    await expect(interactiveItem).toHaveAttribute('data-interactive', 'true')
    await expect(interactiveItem.className).toContain('hover:bg-accent')
    await expect(interactiveItem.className).toContain(
      '-mx-[var(--record-group-hover-offset,0px)]',
    )
    await expect(interactiveItem.tagName).toBe('DIV')
    await expect(plainItem).not.toHaveAttribute('data-interactive')
    await expect(plainItem.className).not.toContain('hover:bg-accent')
  },
  tags: ['!dev', '!autodocs'],
}

export const LinkNamedByContentAndMeta: Story = {
  render: () => (
    <RecordGroupLink
      href="/parcelas/1"
      leading={<svg aria-hidden="true" />}
      meta="Paga"
    >
      Parcela 1
    </RecordGroupLink>
  ),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', {
      name: 'Parcela 1 Paga',
    })

    await expect(link.tagName).toBe('A')
    await expect(link).toHaveAttribute('href', '/parcelas/1')
    await expect(link).toHaveAttribute('data-slot', 'record-group-link')
    await expect(linkSlotOf(canvasElement, 'name')?.textContent).toBe(
      'Parcela 1',
    )
    await expect(linkSlotOf(canvasElement, 'meta')?.textContent).toBe('Paga')
    await expect(link.querySelector('svg')).not.toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const LinkLeadingAndMetaOnlyWhenPassed: Story = {
  render: () => <RecordGroupLink href="/parcelas/1">Parcela 1</RecordGroupLink>,
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Parcela 1' })

    await expect(link.children).toHaveLength(1)
    await expect(linkSlotOf(canvasElement, 'meta')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const LinkRendersThroughConsumerElement: Story = {
  render: () => (
    <RecordGroupLink
      className="extra"
      onClick={() => open()}
      render={<button type="button" />}
    >
      contrato-assinado.pdf
    </RecordGroupLink>
  ),
  play: async ({ canvasElement }) => {
    open.mockClear()
    const button = within(canvasElement).getByRole('button', {
      name: 'contrato-assinado.pdf',
    })

    await userEvent.click(button)

    await expect(open).toHaveBeenCalledTimes(1)
    await expect(button).toHaveAttribute('data-slot', 'record-group-link')
    await expect(button.className).toContain('extra')
    await expect(button.className).toContain(
      'min-h-[var(--record-group-row-height,calc(var(--spacing)*8))]',
    )
    await expect(button.className).toContain(
      '-mx-[var(--record-group-hover-offset,0px)]',
    )
    await expect(button.className).toContain(
      'px-[calc(var(--record-group-row-padding,0px)+var(--record-group-hover-offset,0px))]',
    )
    await expect(button.className).toContain('text-start')
  },
  tags: ['!dev', '!autodocs'],
}

export const LinkNameTruncatesWhileMetaStaysWhole: Story = {
  decorators: [RecordGroupCanvas],
  play: async ({ canvasElement }) => {
    const links = within(canvasElement).getAllByRole('link')
    const long = links[2] as HTMLElement
    const name = long.querySelector(
      '[data-slot="record-group-link-name"]',
    ) as HTMLElement
    const linkMeta = long.querySelector(
      '[data-slot="record-group-link-meta"]',
    ) as HTMLElement

    await expect(links).toHaveLength(4)
    await expect(links[0]).toHaveAccessibleName('Parcela 1 Paga')
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth)
    await expect(linkMeta).toBeVisible()
    await expect(linkMeta.scrollWidth).toBeLessThanOrEqual(linkMeta.clientWidth)
    for (const link of links) {
      await expect(link.scrollWidth).toBeLessThanOrEqual(link.clientWidth)
    }

    long.focus()
    await expect(long).toHaveFocus()
  },
  render: () => <LinkedRecordsGroup />,
  tags: ['!dev', '!autodocs'],
}

export const LoadingRows: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroup
        footer={<button type="button">View history</button>}
        loading
        loadingLabel="Loading the details"
        title="Details"
      >
        <RecordGroupRow label="Type">Document request</RecordGroupRow>
        <RecordGroupRow label="Owner" loading={false}>
          Mariana Souza
        </RecordGroupRow>
      </RecordGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: 'Details' })
    const busy = canvas.getByRole('status', { name: 'Loading the details' })
    const type = rowOf(canvas.getByText('Type'))
    const owner = rowOf(canvas.getByText('Owner'))

    await expect(group).toHaveAttribute('aria-busy', 'true')
    await expect(busy).toHaveAttribute('aria-busy', 'true')
    await expect(busy).toHaveAttribute('data-slot', 'record-group-loading')
    await expect(canvas.getByText('Type')).toBeVisible()
    await expect(type).toHaveAttribute('data-loading', 'true')
    await expect(rowValue(type)).toHaveAttribute('aria-busy', 'true')
    await expect(
      rowValue(type).querySelector('[data-slot="skeleton"]'),
    ).not.toBeNull()
    await expect(canvas.queryByText('Document request')).toBeNull()
    await expect(owner).not.toHaveAttribute('data-loading')
    await expect(canvas.getByText('Mariana Souza')).toBeVisible()
    await expect(
      group.querySelector('[data-slot="record-group-loading-row"]'),
    ).toBeNull()
    await expect(
      canvas.queryByRole('button', { name: 'View history' }),
    ).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const RowLoading: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroup title="Details">
        <RecordGroupRow label="Type">Document request</RecordGroupRow>
        <RecordGroupRow label="Owner" loading>
          Mariana Souza
        </RecordGroupRow>
      </RecordGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const owner = rowOf(canvas.getByText('Owner'))

    await expect(
      canvas.getByRole('region', { name: 'Details' }),
    ).not.toHaveAttribute('aria-busy')
    await expect(canvas.queryByRole('status')).toBeNull()
    await expect(canvas.getByText('Document request')).toBeVisible()
    await expect(owner).toHaveAttribute('data-loading', 'true')
    await expect(rowValue(owner)).toHaveAttribute('aria-busy', 'true')
    await expect(canvas.queryByText('Mariana Souza')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const LoadingPlaceholder: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroup
        collapsible={false}
        loading
        loadingLabel="Loading the record"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const busy = canvas.getByRole('status', { name: 'Loading the record' })
    const group = busy.closest<HTMLElement>('[data-slot="record-group"]')

    await expect(group).toHaveAttribute('aria-busy', 'true')
    await expect(
      group?.querySelectorAll('[data-slot="record-group-loading-row"]'),
    ).toHaveLength(3)
  },
  tags: ['!dev', '!autodocs'],
}

export const LoadingDone: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroup loadingLabel="Loading the details" title="Details">
        <RecordGroupRow label="Type">Document request</RecordGroupRow>
      </RecordGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole('region', { name: 'Details' }),
    ).not.toHaveAttribute('aria-busy')
    await expect(canvas.queryByRole('status')).toBeNull()
    await expect(canvas.getByText('Document request')).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const MetricsTwoColumnsByDefault: Story = {
  render: () => (
    <RecordGroupMetrics>
      <span>Leads</span>
    </RecordGroupMetrics>
  ),
  play: async ({ canvasElement }) => {
    await expect(grid(canvasElement).tagName).toBe('DIV')
    await expect(grid(canvasElement).className).toContain('grid-cols-2')
    await expect(grid(canvasElement).textContent).toBe('Leads')
  },
  tags: ['!dev', '!autodocs'],
}

export const MetricsOneColumnWithClassName: Story = {
  render: () => <RecordGroupMetrics className="extra" columns={1} />,
  play: async ({ canvasElement }) => {
    await expect(grid(canvasElement).className).toContain('grid-cols-1')
    await expect(grid(canvasElement).className).not.toContain('grid-cols-2')
    await expect(grid(canvasElement).className).toContain('extra')
  },
  tags: ['!dev', '!autodocs'],
}

export const MetricsTilesReadWholeAndShareTheRowHeight: Story = {
  decorators: [RecordGroupCanvas],
  play: async ({ canvasElement }) => {
    const indicators = within(
      within(canvasElement).getByRole('region', { name: 'Indicadores' }),
    )
    const terms = indicators
      .getAllByRole('term')
      .map((term) => term.textContent)

    await expect(terms).toEqual([
      'Leads',
      'Conversão',
      'Sucesso',
      'Em negociação',
    ])
    for (const label of terms) {
      const text = indicators.getByText(label as string)
      await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth)
    }
    await expect(
      indicators.getByRole('meter', { name: 'Leads' }),
    ).toHaveAttribute('aria-valuenow', '70')

    const [leads, conversion] = [
      ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="card"]'),
    ]
    await expect(leads?.getBoundingClientRect().top).toBe(
      conversion?.getBoundingClientRect().top,
    )
    await expect(leads?.getBoundingClientRect().height).toBe(
      conversion?.getBoundingClientRect().height,
    )
  },
  render: () => <IndicatorsGroup />,
  tags: ['!dev', '!autodocs'],
}

export const MetricLabelIsTermValueIsDescription: Story = {
  render: () => (
    <RecordGroupMetric
      icon={<svg data-testid="icon" />}
      label="Conversão"
      value="18,5%"
    />
  ),
  play: async ({ canvasElement }) => {
    const metric = metricSlotOf(
      canvasElement,
      'record-group-metric',
    ) as HTMLElement
    const term = metric.querySelector('dt') as HTMLElement

    await expect(metric.tagName).toBe('DL')
    await expect(metric.querySelector('[data-slot="card"]')).not.toBeNull()
    await expect(term.textContent).toBe('Conversão')
    await expect(
      within(canvasElement).getByTestId('icon').parentElement,
    ).toHaveAttribute('aria-hidden', 'true')
    await expect(
      metricSlotOf(canvasElement, 'record-group-metric-value')?.textContent,
    ).toBe('18,5%')
  },
  tags: ['!dev', '!autodocs'],
}

export const MetricTargetAndProgressOnlyWhenPassed: Story = {
  render: () => <RecordGroupMetric label="Leads" value="84" />,
  play: async ({ canvasElement }) => {
    await expect(
      metricSlotOf(canvasElement, 'record-group-metric-target'),
    ).toBeNull()
    await expect(
      metricSlotOf(canvasElement, 'record-group-metric-progress'),
    ).toBeNull()
    await expect(within(canvasElement).queryByRole('meter')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const MetricMeterNamedByLabelAndClamped: Story = {
  render: () => (
    <RecordGroupMetric
      label="Leads"
      progress={1.4}
      target="de 120 planejados"
      value="168"
    />
  ),
  play: async ({ canvasElement }) => {
    const meter = within(canvasElement).getByRole('meter', { name: 'Leads' })

    await expect(
      metricSlotOf(canvasElement, 'record-group-metric-target')?.textContent,
    ).toBe('de 120 planejados')
    await expect(
      metricSlotOf(canvasElement, 'record-group-metric-value')?.textContent,
    ).toBe('168de 120 planejados')
    await expect(meter).toHaveAttribute('aria-valuenow', '100')
  },
  tags: ['!dev', '!autodocs'],
}

export const MetricNegativeOrNonFiniteProgressIsEmpty: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <RecordGroupMetric label="Vendas" progress={-0.2} value="0" />
      <RecordGroupMetric label="Sucesso" progress={Number.NaN} value="0" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const name of ['Vendas', 'Sucesso']) {
      await expect(
        within(canvasElement).getByRole('meter', { name }),
      ).toHaveAttribute('aria-valuenow', '0')
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const MetricMergesClassNameOnTheList: Story = {
  render: () => (
    <RecordGroupMetric className="extra" label="Leads" value="84" />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      metricSlotOf(canvasElement, 'record-group-metric')?.className,
    ).toContain('extra')
  },
  tags: ['!dev', '!autodocs'],
}

export const RowStartLabelsShareOneColumn: Story = {
  ...rowsDefaults,
  play: async ({ canvasElement }) => {
    const request = within(canvasElement).getByRole('region', {
      name: 'Request',
    })
    const [titleRow, statusRow, dueRow, longStartRow] = rowsOf(
      request,
    ) as HTMLElement[]

    for (const row of [titleRow, statusRow, dueRow] as HTMLElement[]) {
      const text = labelText(row)
      await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth)
    }
    const longStart = labelText(longStartRow as HTMLElement)
    await expect(longStart.scrollWidth).toBeGreaterThan(longStart.clientWidth)
    await expect(part(longStartRow as HTMLElement, 'value')).toHaveTextContent(
      'Oct 21',
    )
    await expectStartRows(request)
  },
  render: () => <RequestGroup />,
  tags: ['!dev', '!autodocs'],
}

export const RowLeadingHidesValueIcons: Story = {
  ...rowsDefaults,
  play: async ({ canvasElement }) => {
    const statusRow = rowsOf(canvasElement)[1] as HTMLElement
    const icons = part(statusRow, 'value').querySelectorAll(
      '[data-slot="property-icon"]',
    )

    await expect(icons.length).toBeGreaterThan(0)
    for (const icon of icons) {
      await expect(getComputedStyle(icon).display).toBe('none')
    }
  },
  render: () => <RequestGroup />,
  tags: ['!dev', '!autodocs'],
}

export const RowEditingKeepsRowsAligned: Story = {
  ...rowsDefaults,
  play: async ({ canvasElement }) => {
    const request = within(canvasElement).getByRole('region', {
      name: 'Request',
    })
    const statusRow = rowsOf(request)[1] as HTMLElement

    const title = within(request).getByRole('textbox', { name: 'Title' })
    await userEvent.clear(title)
    await userEvent.type(title, 'Access review, final')
    await userEvent.tab()
    await waitFor(() =>
      expect(
        within(request).getByRole('textbox', { name: 'Title' }),
      ).toHaveValue('Access review, final'),
    )
    await userEvent.click(
      within(request).getByRole('combobox', { name: /^Status/ }),
    )
    await userEvent.click(await screen.findByRole('option', { name: /Done/ }))
    await waitFor(() =>
      expect(within(part(statusRow, 'value')).getByText('Done')).toBeVisible(),
    )
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expectStartRows(request)
  },
  render: () => <RequestGroup />,
  tags: ['!dev', '!autodocs'],
}

export const RowBetweenKeepsTheValueAtTheEnd: Story = {
  ...rowsDefaults,
  play: async ({ canvasElement }) => {
    const customer = within(canvasElement).getByRole('region', {
      name: 'Customer',
    })
    const [, longBetweenRow, longValueRow] = rowsOf(customer) as HTMLElement[]

    for (const row of rowsOf(customer)) {
      const box = row.getBoundingClientRect()
      const paddingEnd = Number.parseFloat(getComputedStyle(row).paddingRight)
      await expect(row).toHaveAttribute('data-align', 'between')
      await expect(
        Math.abs(
          part(row, 'value').getBoundingClientRect().right -
            (box.right - paddingEnd),
        ),
      ).toBeLessThan(1)
      await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth)
    }
    const longBetween = labelText(longBetweenRow as HTMLElement)
    await expect(longBetween.scrollWidth).toBeGreaterThan(
      longBetween.clientWidth,
    )
    await expect(
      part(longBetweenRow as HTMLElement, 'label').getBoundingClientRect()
        .width,
    ).toBeLessThanOrEqual(144)
    await expect(
      within(part(longBetweenRow as HTMLElement, 'value')).getByText('Oct 21'),
    ).toBeVisible()

    const valueLabel = part(longValueRow as HTMLElement, 'label')
    const icon = (
      valueLabel.querySelector('svg') as SVGElement
    ).getBoundingClientRect()
    const labelBox = valueLabel.getBoundingClientRect()
    await expect(labelBox.width).toBeGreaterThanOrEqual(64)
    await expect(icon.left).toBeGreaterThanOrEqual(labelBox.left - 0.5)
    await expect(icon.right).toBeLessThanOrEqual(labelBox.right + 0.5)
    await expect(
      part(longValueRow as HTMLElement, 'value').getBoundingClientRect().left,
    ).toBeGreaterThanOrEqual(labelBox.right - 0.5)
  },
  render: () => <CustomerGroup />,
  tags: ['!dev', '!autodocs'],
}

export const RowStartAlignmentByDefault: Story = {
  ...rowsDefaults,
  render: () => <RecordGroupRow label="Status">Open</RecordGroupRow>,
  play: async ({ canvasElement }) => {
    const row = firstRow(canvasElement)

    await expect(row).toHaveAttribute('data-align', 'start')
    await expect(part(row, 'label').textContent).toBe('Status')
    await expect(part(row, 'value').textContent).toBe('Open')
  },
  tags: ['!dev', '!autodocs'],
}

export const RowBetweenSetsDataAlign: Story = {
  ...rowsDefaults,
  render: () => (
    <RecordGroupRow align="between" label="Status">
      Open
    </RecordGroupRow>
  ),
  play: async ({ canvasElement }) => {
    await expect(firstRow(canvasElement)).toHaveAttribute(
      'data-align',
      'between',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const RowLeadingOnlyWhenPassed: Story = {
  ...rowsDefaults,
  render: () => (
    <div className="flex flex-col">
      <RecordGroupRow label="Status">Open</RecordGroupRow>
      <RecordGroupRow label="Status" leading={<svg aria-hidden="true" />}>
        Open
      </RecordGroupRow>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [plain, withLeading] = rowsOf(canvasElement) as [
      HTMLElement,
      HTMLElement,
    ]

    await expect(part(plain, 'label').querySelector('svg')).toBeNull()
    await expect(part(plain, 'label').children).toHaveLength(1)
    await expect(part(withLeading, 'label').querySelector('svg')).not.toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const RowHidesValueIconsOnlyWithLeading: Story = {
  ...rowsDefaults,
  render: () => (
    <div className="flex flex-col">
      <RecordGroupRow label="Status">
        <svg aria-hidden="true" data-slot="property-icon" />
      </RecordGroupRow>
      <RecordGroupRow label="Status" leading={<svg aria-hidden="true" />}>
        <svg aria-hidden="true" data-slot="property-icon" />
      </RecordGroupRow>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [plain, withLeading] = rowsOf(canvasElement) as [
      HTMLElement,
      HTMLElement,
    ]

    await expect(part(plain, 'value').className).not.toContain('property-icon')
    await expect(part(withLeading, 'value').className).toContain(
      '[&_[data-slot=property-icon]]:hidden',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const RowDescriptionListOfTermAndValue: Story = {
  ...rowsDefaults,
  render: () => <RecordGroupRow label="Owner">Mariana Souza</RecordGroupRow>,
  play: async ({ canvasElement }) => {
    const row = firstRow(canvasElement)
    const term = part(row, 'label')
    const description = part(row, 'value')

    await expect(row.tagName).toBe('DL')
    await expect(row.children).toHaveLength(2)
    await expect(term.tagName).toBe('DT')
    await expect(description.tagName).toBe('DD')
    await expect(term.parentElement).toBe(row)
    await expect(description.parentElement).toBe(row)
    await expect(term.nextElementSibling).toBe(description)
  },
  tags: ['!dev', '!autodocs'],
}

export const Count: Story = {
  ...shellDefaults,
  parameters: {
    docs: {
      description: {
        story:
          '`count` sits after the title inside the trigger, muted and `tabular-nums`, so the region and the trigger read it with the title; it hides while `loading`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <RecordGroup count={2} title="Notas">
        <RecordGroupItem title="Primeira reunião" />
        <RecordGroupItem title="Proposta enviada" />
      </RecordGroup>
      <RecordGroup
        count={2}
        loading
        loadingLabel="Carregando"
        title="Tarefas"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole('region', { name: 'Notas 2' }),
    ).toBeInTheDocument()
    await expect(
      canvasElement.querySelector('[data-slot="record-group-count"]'),
    ).toHaveTextContent('2')
    await expect(
      canvas.getByRole('region', { name: 'Tarefas' }),
    ).toBeInTheDocument()
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyAndError: Story = {
  ...shellDefaults,
  parameters: {
    docs: {
      description: {
        story:
          '`emptyLabel` renders as muted text while `empty`; `error` renders as an alert at the top of the body and wins over `empty`, so the group with an error opens and shows no empty text.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <RecordGroup defaultOpen empty emptyLabel="Nenhuma nota" title="Notas" />
      <RecordGroup
        empty
        emptyLabel="Nenhum documento"
        error="Não foi possível carregar os documentos."
        title="Documentos"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const notes = canvas.getByRole('region', { name: 'Notas' })
    const documents = canvas.getByRole('region', { name: 'Documentos' })

    await expect(notes).toHaveAttribute('data-empty', 'true')
    await userEvent.click(within(notes).getByRole('button', { name: 'Notas' }))
    await expect(within(notes).getByText('Nenhuma nota')).toBeVisible()

    await expect(documents).not.toHaveAttribute('data-empty')
    await expect(within(documents).getByRole('alert')).toHaveTextContent(
      'Não foi possível carregar os documentos.',
    )
    await expect(within(documents).queryByText('Nenhum documento')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const ActionOrder: Story = {
  ...shellDefaults,
  parameters: {
    docs: {
      description: {
        story:
          'The header actions keep one order: a block command passed in `actions`, then View all, the filter and add, each only with its prop. Add is a `+` button named by its label.',
      },
    },
  },
  render: () => (
    <RecordGroup
      actions={<span data-slot="custom-action">Ação</span>}
      add={{ label: 'Nova nota', onClick: onAdd }}
      count={1}
      filter={{ label: 'Filtrar' }}
      title="Notas"
      viewAll={{ label: 'Ver tudo', onClick: onViewAll }}
    >
      <RecordGroupItem title="Primeira reunião" />
    </RecordGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      Array.from(
        canvasElement.querySelectorAll(
          '[data-slot="record-group-actions"] > [data-slot]',
        ),
        (action) => action.getAttribute('data-slot'),
      ),
    ).toEqual([
      'custom-action',
      'record-group-view-all',
      'record-group-filter-trigger',
      'button',
    ])
    await userEvent.click(canvas.getByRole('button', { name: 'Ver tudo' }))
    await expect(onViewAll).toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Nova nota' }))
    await expect(onAdd).toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const AddMenu: Story = {
  ...shellDefaults,
  parameters: {
    docs: {
      description: {
        story:
          'With `items` the `+` opens a menu of the types the group can add, the same `Menu` popover as the filter, and reports the chosen id through `onSelect`; an empty `items` list renders no `+`.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <RecordGroup
        add={{
          items: [
            { id: 'task', label: 'Nova tarefa' },
            { id: 'deadline', label: 'Novo prazo' },
          ],
          label: 'Adicionar à agenda',
          onSelect,
        }}
        title="Agenda"
      />
      <RecordGroup
        add={{ items: [], label: 'Adicionar contato', onSelect }}
        title="Contatos"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.queryByRole('button', { name: 'Adicionar contato' }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar à agenda' }),
    )
    await expect(
      await screen.findByRole('menu', { name: 'Adicionar à agenda' }),
    ).toBeVisible()
    await userEvent.click(screen.getByRole('menuitem', { name: 'Novo prazo' }))
    await expect(onSelect).toHaveBeenCalledWith('deadline')
  },
  tags: ['!dev', '!autodocs'],
}

export const StatusBadgeNeutralWithoutColor: Story = {
  play: async ({ canvasElement }) => {
    const [badge] = badgesOf(canvasElement) as [HTMLElement]

    await expect(badge).toHaveTextContent('Em aberto')
    await expect(badge).toHaveAttribute('data-color', 'neutral')
    await expect(badge.getAttribute('style')).toBeNull()
  },
  render: () => <RecordStatusBadge>Em aberto</RecordStatusBadge>,
  tags: ['!dev', '!autodocs'],
}

export const StatusBadgeTintsFromColor: Story = {
  play: async ({ canvasElement }) => {
    const badges = badgesOf(canvasElement)

    await expect(badges.map((badge) => badge.textContent)).toEqual(
      statuses.map((status) => status.label),
    )
    for (const [index, status] of statuses.entries()) {
      const badge = badges[index] as HTMLElement
      if (!status.color) {
        await expect(badge).toHaveAttribute('data-color', 'neutral')
        continue
      }
      const style = badge.getAttribute('style') ?? ''
      await expect(badge).toHaveAttribute('data-color', 'custom')
      await expect(style).toContain(
        `color-mix(in srgb, ${status.color} 8%, transparent)`,
      )
      await expect(style).toContain(
        `color-mix(in srgb, ${status.color} 90%, var(--foreground))`,
      )
    }
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      {statuses.map((status) => (
        <RecordStatusBadge color={status.color} key={status.label}>
          {status.label}
        </RecordStatusBadge>
      ))}
    </div>
  ),
  tags: ['!dev', '!autodocs'],
}

export const StatusBadgeOneHeightInEveryVariant: Story = {
  play: async ({ canvasElement }) => {
    const badges = badgesOf(canvasElement)
    const heights = new Set(
      badges.map((badge) => badge.getBoundingClientRect().height),
    )

    await expect(badges).toHaveLength(statusBadgeVariants.length * 2)
    await expect(heights.size).toBe(1)
    for (const badge of badges) {
      const row = badge.closest(
        '[data-slot="record-group-link"], [data-slot="record-group-item"]',
      ) as HTMLElement
      await expect(badge.getBoundingClientRect().height).toBeLessThanOrEqual(
        row.getBoundingClientRect().height,
      )
      await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth)
    }
    await expect(
      within(canvasElement).getAllByRole('link', { name: /Quitado$/ }),
    ).toHaveLength(statusBadgeVariants.length)
  },
  render: () => (
    <div className="flex w-96 max-w-full flex-col gap-6">
      {statusBadgeVariants.map((variant) => (
        <RecordGroup
          key={variant}
          title={`Parcelas (${variant})`}
          variant={variant}
        >
          <RecordGroupLink
            href={`#/parcelas/${variant}-1`}
            leading={<ReceiptIcon aria-hidden />}
            meta={
              <RecordStatusBadge color={tokens.success}>
                Quitado
              </RecordStatusBadge>
            }
          >
            Parcela 1
          </RecordGroupLink>
          <RecordGroupItem
            leading={<ReceiptIcon aria-hidden />}
            title="Parcela 2"
          >
            <span className="truncate text-muted-foreground">10/12/2026</span>
            <RecordStatusBadge>Em aberto</RecordStatusBadge>
          </RecordGroupItem>
        </RecordGroup>
      ))}
    </div>
  ),
  tags: ['!dev', '!autodocs'],
}

export const SubgroupClosedUnderHeadingOpensFromTitle: Story = {
  render: () => (
    <RecordGroupSubgroup title="Versão 2">
      <p>Body</p>
    </RecordGroupSubgroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heading = canvas.getByRole('heading', { level: 3 })

    await expect(heading.contains(subgroupTriggerOf(canvasElement))).toBe(true)
    await expect(subgroupTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    await expect(canvas.queryByText('Body')).toBeNull()
    await expect(canvas.queryByRole('region')).toBeNull()

    await userEvent.click(subgroupTriggerOf(canvasElement))

    await waitFor(() => expect(canvas.queryByText('Body')).not.toBeNull())
    await expect(subgroupTriggerOf(canvasElement)).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const SubgroupDefaultOpenReportsToggles: Story = {
  render: () => (
    <RecordGroupSubgroup defaultOpen onOpenChange={toggle} title="Versão 2">
      <p>Body</p>
    </RecordGroupSubgroup>
  ),
  play: async ({ canvasElement }) => {
    toggle.mockClear()
    const canvas = within(canvasElement)

    await expect(canvas.queryByText('Body')).not.toBeNull()

    await userEvent.click(subgroupTriggerOf(canvasElement))

    await waitFor(() => expect(canvas.queryByText('Body')).toBeNull())
    await expect(toggle.mock.calls.map(([next]) => next)).toEqual([false])
  },
  tags: ['!dev', '!autodocs'],
}

export const SubgroupFollowsOpenWhenControlled: Story = {
  render: () => <Controlled />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.queryByText('Body')).toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: 'Open outside' }))

    await waitFor(() => expect(canvas.queryByText('Body')).not.toBeNull())
  },
  tags: ['!dev', '!autodocs'],
}

export const SubgroupMetaIsPartOfTheTriggerName: Story = {
  render: () => <RecordGroupSubgroup meta="Rascunho" title="Versão 2" />,
  play: async ({ canvasElement }) => {
    const meta = canvasElement.querySelector(
      '[data-slot="record-group-subgroup-meta"]',
    )

    await expect(subgroupTriggerOf(canvasElement).contains(meta)).toBe(true)
    await expect(
      within(canvasElement).getByRole('button', { name: 'Versão 2 Rascunho' }),
    ).toBe(subgroupTriggerOf(canvasElement))
  },
  tags: ['!dev', '!autodocs'],
}

export const SubgroupCountFollowsTheTitle: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroupSubgroup count={4} meta="Rascunho" title="Versão 2" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const trigger = subgroupTriggerOf(canvasElement)
    const count = canvasElement.querySelector(
      '[data-slot="record-group-subgroup-count"]',
    ) as HTMLElement
    const meta = canvasElement.querySelector(
      '[data-slot="record-group-subgroup-meta"]',
    ) as HTMLElement
    const title = count.previousElementSibling as HTMLElement

    await expect(title).toHaveTextContent('Versão 2')
    await expect(
      count.getBoundingClientRect().left - title.getBoundingClientRect().right,
    ).toBeCloseTo(4, 0)
    await expect(meta.getBoundingClientRect().left).toBeGreaterThan(
      count.getBoundingClientRect().right,
    )
    await expect(trigger).toHaveAccessibleName('Versão 2 4 Rascunho')
  },
  tags: ['!dev', '!autodocs'],
}

export const SubgroupNotCollapsibleShowsItsContent: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroupSubgroup collapsible={false} count={2} title="Versão 2">
        <p>Body</p>
      </RecordGroupSubgroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heading = canvas.getByRole('heading', { level: 3 })
    const content = canvasElement.querySelector(
      '[data-slot="record-group-subgroup-content"]',
    ) as HTMLElement

    await expect(heading).toHaveTextContent('Versão 2')
    await expect(canvas.queryByRole('button')).toBeNull()
    await expect(heading.querySelector('svg')).toBeNull()
    await expect(canvas.getByText('Body')).toBeVisible()
    await expect(content.getBoundingClientRect().left).toBeCloseTo(
      heading.getBoundingClientRect().left,
      0,
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const SubgroupChevronAtTheEnd: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroupSubgroup chevron="end" count={4} title="Versão 2">
        <p>Body</p>
      </RecordGroupSubgroup>
      <RecordGroupSubgroup chevron="end" meta="Rascunho" title="Versão 3">
        <p>Body 3</p>
      </RecordGroupSubgroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    for (const name of [/Versão 2/, /Versão 3/]) {
      const trigger = canvas.getByRole('button', { name })
      const icon = trigger.querySelector('svg') as SVGElement
      await expect(trigger.firstElementChild?.tagName).toBe('SPAN')
      await expect(icon.getBoundingClientRect().right).toBeCloseTo(
        trigger.getBoundingClientRect().right,
        0,
      )
    }

    const meta = canvasElement.querySelector(
      '[data-slot="record-group-subgroup-meta"]',
    ) as HTMLElement
    const icon = canvas
      .getByRole('button', { name: /Versão 3/ })
      .querySelector('svg') as SVGElement
    await expect(icon.getBoundingClientRect().left).toBeGreaterThan(
      meta.getBoundingClientRect().right,
    )

    const trigger = canvas.getByRole('button', { name: /Versão 2/ })
    await userEvent.click(trigger)
    await waitFor(() => expect(canvas.queryByText('Body')).not.toBeNull())
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  },
  tags: ['!dev', '!autodocs'],
}
