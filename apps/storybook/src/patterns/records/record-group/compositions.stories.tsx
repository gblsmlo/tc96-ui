import {
  CalendarDotsIcon,
  CurrencyDollarIcon,
  DotsThreeIcon,
  HashIcon,
  PencilSimpleIcon,
  PercentIcon,
  PlusIcon,
  ReceiptIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import {
  DateProperty,
  RecordGroup,
  RecordGroupAction,
  RecordGroupActionMenu,
  RecordGroupCollapsibleItem,
  RecordGroupFilter,
  type RecordGroupFilterValues,
  RecordGroupItem,
  RecordGroupMetric,
  RecordGroupMetrics,
  RecordGroupRow,
  StatusBadge,
  TextProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import {
  RecordGroupCanvas,
  recordGroupControls,
  contractInstallments,
  contracts,
  installmentStatuses,
} from './record-group-fixtures'

const meta = preview.meta({
  args: {
    actions: <RecordGroupAction icon={PlusIcon} label="Add property" />,
    title: 'Contract',
  },
  component: RecordGroup,
  decorators: [RecordGroupCanvas],
  parameters: { controls: recordGroupControls },
  tags: ['!autodocs'],
  title: 'Patterns/RecordGroup/Compositions',
})

/** For the values of one record, each beside its label. */
export const Fields = meta.story({
  args: {
    children: (
      <>
        <RecordGroupRow
          label="Amount"
          leading={<CurrencyDollarIcon aria-hidden />}
        >
          <TextProperty value="$ 42,000" variant="plain" />
        </RecordGroupRow>
        <RecordGroupRow label="Paid" leading={<PercentIcon aria-hidden />}>
          <TextProperty value="70%" variant="plain" />
        </RecordGroupRow>
        <RecordGroupRow label="Installments" leading={<HashIcon aria-hidden />}>
          <TextProperty value="12" variant="plain" />
        </RecordGroupRow>
        <RecordGroupRow
          label="Next due"
          leading={<CalendarDotsIcon aria-hidden />}
        >
          <DateProperty readOnly value="2026-10-21" variant="plain" />
        </RecordGroupRow>
      </>
    ),
  },
})

/** For records the user opens, one per line, with the filter beside the add button, the commands of each row in its menu and the history below. */
export const List = meta.story({
  args: { title: 'Installments' },
  render: function Render(args) {
    const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>(
      {},
    )
    const statuses = filterValues.status ?? []
    const shown = contractInstallments.filter(
      ({ status }) => statuses.length === 0 || statuses.includes(status),
    )
    return (
      <RecordGroup
        {...args}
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
            <RecordGroupAction icon={PlusIcon} label="Add installment" />
          </>
        }
        count={shown.length}
        footer={<Button variant="secondary">View history</Button>}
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
                onSelect={() => undefined}
              />
            }
          />
        ))}
      </RecordGroup>
    )
  },
})

/** For records that hold other records: each row folds its own, closed at first, with the status before the date. */
export const ListWithSubItems = meta.story({
  args: {
    chevron: 'start',
    children: contracts.map(({ date, id, status, title }) => (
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
    )),
    count: 2,
    title: 'Contracts',
  },
})

/** For figures the user compares at a glance. */
export const Metrics = meta.story({
  args: {
    children: (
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
    ),
  },
})
