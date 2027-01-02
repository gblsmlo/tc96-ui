import {
  CalendarDotsIcon,
  CurrencyDollarIcon,
  HashIcon,
  PercentIcon,
  PlusIcon,
  ReceiptIcon,
  ShapesIcon,
} from '@phosphor-icons/react'
import {
  DateProperty,
  type PropertyOption,
  RecordGroup,
  RecordGroupAction,
  RecordGroupFilter,
  type RecordGroupFilterValues,
  RecordGroupItem,
  type RecordGroupProps,
  RecordGroupRow,
  type RecordGroupRowAlign,
  type RecordGroupVariant,
  SelectProperty,
  StatusBadge,
  TextProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import { longInstallmentTitle, stageOptions } from './record-group-fixtures'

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

export const historyFooter = <Button variant="secondary">View history</Button>

export const recordGroupArgs = {
  actions: <RecordGroupAction icon={PlusIcon} label="Add property" />,
  children: <ContractRows />,
  title: 'Contract',
} satisfies RecordGroupProps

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
