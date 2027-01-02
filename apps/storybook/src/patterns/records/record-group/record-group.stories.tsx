import {
  CalendarDotsIcon,
  CurrencyDollarIcon,
  HashIcon,
  PercentIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import {
  DateProperty,
  RecordGroup,
  RecordGroupAction,
  RecordGroupActionMenu,
  RecordGroupCollapsibleItem,
  RecordGroupFilter,
  RecordGroupItem,
  RecordGroupMetric,
  RecordGroupMetrics,
  RecordGroupRow,
  RecordGroupSubgroup,
  RecordGroupView,
  TextProperty,
} from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { RecordGroupCanvas, recordGroupControls } from './record-group-fixtures'

const meta = preview.meta({
  args: {
    actions: <RecordGroupAction icon={PlusIcon} label="Add property" />,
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
    title: 'Contract',
  },
  component: RecordGroup,
  decorators: [RecordGroupCanvas],
  parameters: { controls: recordGroupControls },
  subcomponents: {
    RecordGroupAction,
    RecordGroupActionMenu,
    RecordGroupCollapsibleItem,
    RecordGroupFilter,
    RecordGroupItem,
    RecordGroupMetric,
    RecordGroupMetrics,
    RecordGroupRow,
    RecordGroupSubgroup,
    RecordGroupView,
  },
  tags: ['autodocs'],
  title: 'Patterns/RecordGroup',
})

export const Default = meta.story()
