import {
  CalendarDotsIcon,
  CurrencyDollarIcon,
  DotsThreeIcon,
  HashIcon,
  PencilSimpleIcon,
  PercentIcon,
  PlusIcon,
  ReceiptIcon,
  ShapesIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  DateProperty,
  defineRecordGroup,
  type PropertyOption,
  RecordGroup,
  RecordGroupAction,
  RecordGroupActionMenu,
  RecordGroupCollapsibleItem,
  RecordGroupFilter,
  type RecordGroupFilterValues,
  RecordGroupItem,
  RecordGroupMetric,
  RecordGroupMetrics,
  type RecordGroupProps,
  RecordGroupRow,
  type RecordGroupRowAlign,
  type RecordGroupValue,
  type RecordGroupVariant,
  SelectProperty,
  StatusBadge,
  TextProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import {
  createVocabularyOptions,
  defineStatusAppearance,
  enVocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'

export const RecordGroupCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)

export function ContractRows({
  align,
}: Readonly<{ align?: RecordGroupRowAlign }>) {
  return (
    <>
      <RecordGroupRow
        align={align}
        label="Amount"
        leading={<CurrencyDollarIcon aria-hidden />}
      >
        <TextProperty value="$ 42,000" variant="plain" />
      </RecordGroupRow>
      <RecordGroupRow
        align={align}
        label="Paid"
        leading={<PercentIcon aria-hidden />}
      >
        <TextProperty value="70%" variant="plain" />
      </RecordGroupRow>
      <RecordGroupRow
        align={align}
        label="Installments"
        leading={<HashIcon aria-hidden />}
      >
        <TextProperty value="12" variant="plain" />
      </RecordGroupRow>
      <RecordGroupRow
        align={align}
        label="Next due"
        leading={<CalendarDotsIcon aria-hidden />}
      >
        <DateProperty readOnly value="2026-10-21" variant="plain" />
      </RecordGroupRow>
    </>
  )
}

const contractInstallments = [
  { id: 'first', status: 'paid', title: 'Installment 1' },
  { id: 'second', status: 'scheduled', title: 'Installment 2' },
  { id: 'third', status: 'scheduled', title: 'Installment 3' },
] as const

const installmentStatuses = {
  paid: { label: 'Paid', status: 'success' },
  scheduled: { label: 'Scheduled', status: 'plan' },
} as const

export function InstallmentsListGroup({
  onAdd,
  onItemAction,
  ...props
}: Readonly<
  RecordGroupProps & {
    onAdd?: () => void
    onItemAction?: (itemId: string, actionId: string) => void
  }
>) {
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({})
  const statuses = filterValues.status ?? []
  const shown = contractInstallments.filter(
    ({ status }) => statuses.length === 0 || statuses.includes(status),
  )

  return (
    <RecordGroup
      {...props}
      actions={
        <>
          <RecordGroupFilter
            clearLabel={enVocabularyLabels.viewSettings.clearFilters}
            filterLabel="Filters"
            filters={[
              {
                allLabel: 'All statuses',
                id: 'status',
                label: enVocabularyLabels.property.status,
                options: [
                  { label: 'Paid', value: 'paid' },
                  { label: 'Scheduled', value: 'scheduled' },
                ],
              },
            ]}
            filterValues={filterValues}
            label="Filter"
            onFilterValuesChange={setFilterValues}
          />
          <RecordGroupAction
            icon={PlusIcon}
            label="Add installment"
            onClick={() => onAdd?.()}
          />
        </>
      }
      count={shown.length}
    >
      {shown.map(({ id, status, title }) => (
        <RecordGroupItem
          href={`#/installments/${id}`}
          key={id}
          leading={<ReceiptIcon aria-hidden />}
          meta={
            <StatusBadge status={installmentStatuses[status].status}>
              {installmentStatuses[status].label}
            </StatusBadge>
          }
          title={title}
          trailing={
            <RecordGroupActionMenu
              icon={DotsThreeIcon}
              items={[
                { icon: PencilSimpleIcon, id: 'edit', label: 'Edit' },
                { type: 'separator' },
                {
                  destructive: true,
                  icon: TrashIcon,
                  id: 'remove',
                  label: 'Delete',
                },
              ]}
              label={`Actions: ${title}`}
              onSelect={(actionId) => onItemAction?.(id, actionId)}
            />
          }
        />
      ))}
    </RecordGroup>
  )
}

export function ContractMetrics() {
  return (
    <RecordGroupMetrics>
      <RecordGroupMetric
        icon={CurrencyDollarIcon}
        label="Amount"
        value="$ 42,000"
      />
      <RecordGroupMetric
        icon={PercentIcon}
        label="Paid"
        progress={0.7}
        value="70%"
      />
      <RecordGroupMetric icon={HashIcon} label="Installments" value={12} />
      <RecordGroupMetric
        icon={CalendarDotsIcon}
        label="Next due"
        value="Oct 21"
      />
    </RecordGroupMetrics>
  )
}

const contracts = [
  {
    date: 'Since Oct 3',
    id: 'services',
    status: 'scheduled',
    title: 'Services contract',
  },
  { date: 'Oct 1 – 14', id: 'license', status: 'paid', title: 'License' },
] as const

export function ContractSubItems() {
  return contracts.map(({ date, id, status, title }) => (
    <RecordGroupCollapsibleItem
      key={id}
      meta={
        <span className="flex items-center gap-2">
          <StatusBadge status={installmentStatuses[status].status}>
            {installmentStatuses[status].label}
          </StatusBadge>
          {date}
        </span>
      }
      title={title}
    >
      {contractInstallments.map((installment) => (
        <RecordGroupItem
          key={installment.id}
          leading={<HashIcon aria-hidden />}
          title={installment.title}
        />
      ))}
    </RecordGroupCollapsibleItem>
  ))
}

export const historyFooter = <Button variant="secondary">View history</Button>

export const recordGroupArgs = {
  actions: <RecordGroupAction icon={PlusIcon} label="Add property" />,
  children: <ContractRows />,
  title: 'Contract',
} satisfies RecordGroupProps

export const recordGroupVariants = [
  'plain',
  'card',
  'inset',
] as const satisfies readonly RecordGroupVariant[]

const contractMetrics = [
  { icon: 'amount', id: 'amount', label: 'Amount' },
  { icon: 'status', id: 'paid', label: 'Paid' },
  { icon: 'charge', id: 'installments', label: 'Installments' },
  { icon: 'due', id: 'due', label: 'Next due' },
] as const

export const contractMetricsSchema = defineRecordGroup({
  display: 'metrics',
  metrics: contractMetrics,
  title: 'Contract',
})

export const contractMetricsValue: RecordGroupValue<
  typeof contractMetricsSchema
> = {
  amount: { value: '$ 42,000' },
  due: { value: 'Oct 21' },
  installments: { value: 12 },
  paid: { progress: 0.7, value: '70%' },
}

export const linkedRecordsSchema = defineRecordGroup({
  actions: [
    { id: 'edit', label: 'Edit' },
    { id: 'duplicate', label: 'Duplicate' },
    { destructive: true, id: 'unlink', label: 'Unlink' },
  ],
  display: 'list',
  icon: 'contract',
  title: 'Linked records',
})

export const linkedRecordsValue: RecordGroupValue<typeof linkedRecordsSchema> =
  [
    {
      badge: { label: 'Signed', status: 'success' },
      href: '#contract-2026',
      id: 'contract',
      text: 'Oct 2',
      title: 'Service agreement 2026',
    },
    {
      badge: { label: 'Overdue', status: 'error' },
      href: '#invoice-118',
      icon: 'charge',
      id: 'invoice',
      text: '$ 4,500',
      tone: 'danger',
      title: 'Invoice 118',
    },
    {
      actions: ['edit'],
      href: '#request-1042',
      icon: 'type',
      id: 'request',
      text: 'Oct 21',
      title: 'Document request',
    },
  ]

export const todoSchema = defineRecordGroup({
  actions: [
    {
      id: 'queue',
      label: 'Move to',
      options: [
        { label: 'This week', value: 'week' },
        { label: 'Later', value: 'later' },
      ],
    },
  ],
  display: 'list',
  title: 'To do',
})

export const todoValue: RecordGroupValue<typeof todoSchema> = [
  {
    actionValues: { queue: 'later' },
    checked: false,
    href: '#draft',
    id: 'draft',
    title: 'Review the draft',
  },
]

export const singleActionSchema = defineRecordGroup({
  actions: [{ icon: 'link', id: 'copy', label: 'Copy link' }],
  display: 'list',
  title: 'Linked records',
})

export const singleActionValue: RecordGroupValue<typeof singleActionSchema> = [
  { href: '#contract-2026', id: 'contract', title: 'Service agreement 2026' },
]

export const signatureSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    { id: 'signing', kind: 'schedule', label: 'Signing' },
    { id: 'createdAt', kind: 'dateTime', label: 'Created' },
    { id: 'health', kind: 'badge', label: 'Health' },
    {
      countLabel: { one: '{count} reminder', other: '{count} reminders' },
      display: 'count',
      id: 'reminders',
      kind: 'tags',
      label: 'Reminders',
      options: [
        { label: '10 minutes before', value: '10' },
        { label: '30 minutes before', value: '30' },
      ],
    },
  ],
  title: 'Signature',
})

export const signatureValue: RecordGroupValue<typeof signatureSchema> = {
  createdAt: '2026-11-23T01:34:00.000Z',
  health: { label: 'On track', status: 'success', text: 'due in 2 weeks' },
  reminders: ['10', '30'],
  signing: { day: '2026-11-30', endTime: '01:00', startTime: '00:00' },
}

const filterSortOptions = [
  { label: 'Closest', value: 'closest' },
  { label: 'Farthest', value: 'farthest' },
]

export function ComposedFilter({
  initialValues = {},
  onFilterValuesChange,
  onSortChange,
}: Readonly<{
  initialValues?: RecordGroupFilterValues
  onFilterValuesChange?: (values: RecordGroupFilterValues) => void
  onSortChange?: (value: string) => void
}>) {
  const [filterValues, setFilterValues] = useState(initialValues)
  const [sortValue, setSortValue] = useState('closest')

  return (
    <RecordGroupFilter
      clearLabel={enVocabularyLabels.viewSettings.clearFilters}
      filterLabel="Filters"
      filters={[
        {
          allLabel: 'All types',
          id: 'type',
          label: enVocabularyLabels.property.type,
          options: [
            { label: 'Invoice', value: 'invoice' },
            { label: 'Contract', value: 'contract' },
          ],
        },
      ]}
      filterValues={filterValues}
      label="Filter"
      onFilterValuesChange={(next) => {
        onFilterValuesChange?.(next)
        setFilterValues(next)
      }}
      onSortChange={(next) => {
        onSortChange?.(next)
        setSortValue(next)
      }}
      sortLabel="Sort"
      sortOptions={filterSortOptions}
      sortValue={sortValue}
    />
  )
}

export const stageOptions: PropertyOption[] = createVocabularyOptions(
  ['progress', 'hold', 'done'],
  defineStatusAppearance({
    done: 'done',
    hold: 'todo',
    progress: 'in-progress',
  }),
  {
    done: enVocabularyLabels.status.done,
    hold: 'On hold',
    progress: 'In progress',
  },
)

export function EditableRowsGroup() {
  const [name, setName] = useState<string | null>('Service agreement')
  const [stage, setStage] = useState<string | null>('progress')

  return (
    <RecordGroup title="Contract">
      <RecordGroupRow label="Name" leading={<HashIcon aria-hidden />}>
        <TextProperty
          ariaLabel="Name"
          editing="inline"
          onCommit={setName}
          value={name}
        />
      </RecordGroupRow>
      <RecordGroupRow label="Stage" leading={<ShapesIcon aria-hidden />}>
        <SelectProperty
          ariaLabel="Stage"
          onValueChange={setStage}
          options={stageOptions}
          value={stage}
        />
      </RecordGroupRow>
      <RecordGroupRow
        label="Next due"
        leading={<CalendarDotsIcon aria-hidden />}
      >
        <DateProperty readOnly value="2026-10-21" variant="plain" />
      </RecordGroupRow>
    </RecordGroup>
  )
}

export const longInstallmentTitle =
  'Installment 3 of the service agreement, renegotiated in September with the customer'

const installments = [
  { id: 'first', status: 'paid', title: 'Installment 1' },
  { id: 'second', status: 'scheduled', title: 'Installment 2' },
  { id: 'third', status: 'scheduled', title: longInstallmentTitle },
] as const

const installmentStatusOptions: readonly PropertyOption[] = [
  { label: 'Paid', value: 'paid' },
  { label: 'Scheduled', value: 'scheduled' },
]

export function SelectItemsGroup() {
  const [status, setStatus] = useState<Record<string, string | null>>(
    Object.fromEntries(installments.map(({ id, status }) => [id, status])),
  )

  return (
    <RecordGroup title="Installments">
      {installments.map(({ id, title }) => (
        <RecordGroupItem
          key={id}
          leading={<ReceiptIcon aria-hidden />}
          title={title}
          trailing={
            <SelectProperty
              ariaLabel={`Status of ${title}`}
              onValueChange={(next) =>
                setStatus((current) => ({ ...current, [id]: next }))
              }
              options={installmentStatusOptions}
              value={status[id] ?? null}
              variant="plain"
            />
          }
        />
      ))}
    </RecordGroup>
  )
}

export function StatusBadgesGroup({
  variant,
}: Readonly<{ variant?: RecordGroupVariant }>) {
  return (
    <RecordGroup title={`Installments ${variant ?? ''}`} variant={variant}>
      <RecordGroupItem
        href="#/installments/first"
        leading={<ReceiptIcon aria-hidden />}
        meta={<StatusBadge status="success">Paid</StatusBadge>}
        title="Installment 1"
      />
      <RecordGroupItem
        leading={<ReceiptIcon aria-hidden />}
        meta={<StatusBadge status="plan">Scheduled</StatusBadge>}
        title="Installment 2"
      />
    </RecordGroup>
  )
}
