import { PhoneProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  phoneArgs,
  phoneArgTypes,
  PhoneCanvas,
  type PhoneControls,
  ComposedPhone,
} from './phone-fixtures'

const meta = preview.type<{ args: PhoneControls }>().meta({
  args: phoneArgs,
  argTypes: phoneArgTypes,
  component: metaComponent<PhoneControls>(PhoneProperty),
  decorators: [PhoneCanvas],
  render: (args) => <ComposedPhone {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PhoneProperty/Variants',
})

/** Each number on a filled badge. */
export const Badge = meta.story({ args: { variant: 'badge' } })
