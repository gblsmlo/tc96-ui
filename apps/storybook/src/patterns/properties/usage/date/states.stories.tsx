import { DateProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  dateArgs,
  dateArgTypes,
  DateCanvas,
  type DateControls,
  ComposedDate,
} from './date-fixtures'

const meta = preview.type<{ args: DateControls }>().meta({
  args: dateArgs,
  argTypes: dateArgTypes,
  component: metaComponent<DateControls>(DateProperty),
  decorators: [DateCanvas],
  render: (args) => <ComposedDate {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/DateProperty/States',
})

/** No date yet; the fallback stands in. */
export const Empty = meta.story({ args: { value: '' } })

/** The date with no calendar to open. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The calendar does not open. */
export const Disabled = meta.story({ args: { disabled: true } })
