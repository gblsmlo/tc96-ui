import { OTPField } from '@tc96/primitives/otp-field'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedOTPField,
  OTPFieldCanvas,
  otpFieldArgs,
} from './otp-field-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/OTPField/Sizes',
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

export const Large = meta.story({ args: { size: 'lg' } })
