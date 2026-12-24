import { DateRangeProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  dateRangeArgs,
  dateRangeArgTypes,
  DateRangeCanvas,
  type DateRangeControls,
  ComposedDateRange,
} from './date-range-fixtures'

const meta = preview.type<{ args: DateRangeControls }>().meta({
  args: dateRangeArgs,
  argTypes: dateRangeArgTypes,
  component: metaComponent<DateRangeControls>(DateRangeProperty),
  decorators: [DateRangeCanvas],
  render: (args) => <ComposedDateRange {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/DateRangeProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
