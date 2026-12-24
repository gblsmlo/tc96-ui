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
  title: 'Patterns/Properties/DateProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
