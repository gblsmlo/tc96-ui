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
  title: 'Patterns/Properties/DateRangeProperty/States',
})

/** No period yet; the fallback stands in. */
export const Empty = meta.story({ args: { ends: 'none' } })

/** The period with no calendar to open. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The calendar does not open. */
export const Disabled = meta.story({ args: { disabled: true } })
