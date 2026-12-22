import {
  OTPField,
  OTPFieldInput,
  OTPFieldSeparator,
} from '@tc96/primitives/otp-field'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedOTPField,
  OTPFieldCanvas,
  otpFieldArgs,
} from './otp-field-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/OTPField',
  component: OTPField,
  subcomponents: { OTPFieldInput, OTPFieldSeparator },
  tags: ['autodocs'],
  decorators: [OTPFieldCanvas],
  args: {
    ...otpFieldArgs,
    onValueChange: fn(),
    onValueComplete: fn(),
    onValueInvalid: fn(),
  },
  render: (args) => <ComposedOTPField {...args} />,
})

export const Default = meta.story()
