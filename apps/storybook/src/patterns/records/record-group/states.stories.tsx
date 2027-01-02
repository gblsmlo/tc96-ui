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
  RecordGroupRow,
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
  tags: ['!autodocs'],
  title: 'Patterns/RecordGroup/States',
})

/** The rows are out of the way; the user opens them from the title. */
export const Closed = meta.story({ args: { defaultOpen: false } })

/** The values are on their way; the user already reads the labels. */
export const Loading = meta.story({
  args: { loading: true, loadingLabel: 'Loading the contract' },
})

/** There is no row to read; the user can still add the first one. */
export const Empty = meta.story({
  args: {
    children: undefined,
    empty: true,
    emptyLabel: 'No properties yet',
    open: true,
  },
})

/** The rows could not be loaded; the user reads why. */
export const Failed = meta.story({
  args: {
    children: undefined,
    error: 'The contract could not be loaded.',
  },
})
