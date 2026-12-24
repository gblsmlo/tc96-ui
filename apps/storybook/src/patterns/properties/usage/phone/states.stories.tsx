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
  title: 'Patterns/Properties/PhoneProperty/States',
})

/** No number yet; the add button carries the placeholder. */
export const Empty = meta.story({ args: { value: [] } })

/** The numbers with no way to add or remove. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The add and remove buttons are off. */
export const Disabled = meta.story({ args: { disabled: true } })
