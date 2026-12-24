import { PhoneInput } from '@tc96/patterns/properties/display/phone-input/phone-input'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  phoneInputArgs,
  phoneInputArgTypes,
  PhoneInputCanvas,
  type PhoneInputControls,
  ComposedPhoneInput,
} from './phone-input-fixtures'

const meta = preview.type<{ args: PhoneInputControls }>().meta({
  args: phoneInputArgs,
  argTypes: phoneInputArgTypes,
  component: metaComponent<PhoneInputControls>(PhoneInput),
  decorators: [PhoneInputCanvas],
  render: (args) => <ComposedPhoneInput {...args} />,
  tags: ['autodocs'],
  title: 'Patterns/Properties/PhoneInput',
})

export const Default = meta.story()
