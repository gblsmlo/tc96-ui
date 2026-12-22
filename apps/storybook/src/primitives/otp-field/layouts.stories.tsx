import { OTPField } from '@tc96/primitives/otp-field'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedOTPField,
  OTPFieldCanvas,
  RecoveryCodeField,
  otpFieldArgs,
} from './otp-field-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/OTPField/Layouts',
  component: OTPField,
  tags: ['!autodocs'],
  decorators: [OTPFieldCanvas],
  args: {
    ...otpFieldArgs,
    onValueChange: fn(),
    onValueComplete: fn(),
    onValueInvalid: fn(),
  },
  render: (args) => <ComposedOTPField {...args} />,
})

/** When a long code is easier to read in two halves. */
export const SeparatorInTheMiddle = meta.story({
  render: (args) => <ComposedOTPField {...args} separator />,
})

/** When the user needs a hint about where the code comes from. */
export const DescriptionBelow = meta.story({
  render: (args) => (
    <ComposedOTPField {...args} description="The code expires in 10 minutes." />
  ),
})

/** When the text around the slots already names them. */
export const WithoutLabel = meta.story({
  render: (args) => <ComposedOTPField {...args} labelHidden />,
})

/** For a short code, such as a device PIN. */
export const FourSlots = meta.story({ args: { length: 4 } })

/** For a backup code of letters and digits, written in two groups. */
export const TwoGroupsOfFour = meta.story({
  render: (args) => <RecoveryCodeField {...args} />,
})
