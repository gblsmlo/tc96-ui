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
import {
  RecordGroupCanvas,
  recordGroupControls,
  recordGroupVariants,
} from './record-group-fixtures'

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
  title: 'Patterns/RecordGroup/Variants',
})

/** To compare the surfaces before choosing one. */
export const All = meta.story({
  render: (args) => (
    <div className="flex flex-col gap-6">
      {recordGroupVariants.map((variant) => (
        <RecordGroup
          {...args}
          key={variant}
          title={variant}
          variant={variant}
        />
      ))}
    </div>
  ),
  tags: ['!test', '!manifest'],
})

/** For a group that stands apart from the page, its title inside the panel. */
export const Card = meta.story({ args: { variant: 'card' } })

/** For a group whose title stays on the page, above the panel of its rows. */
export const Inset = meta.story({ args: { variant: 'inset' } })
