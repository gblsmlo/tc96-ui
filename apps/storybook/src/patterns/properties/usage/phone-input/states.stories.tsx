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
  tags: ['!autodocs'],
  title: 'Patterns/Properties/PhoneInput/States',
})

/** The number was refused; only the number field is marked. */
export const Invalid = meta.story({
  args: { invalid: true, value: '+55119876' },
})

/** The number can be read and copied, not changed. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** Neither the country nor the number takes input. */
export const Disabled = meta.story({ args: { disabled: true } })
