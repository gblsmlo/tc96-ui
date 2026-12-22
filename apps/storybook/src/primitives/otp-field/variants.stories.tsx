import { OTPField } from '@tc96/primitives/otp-field'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedOTPField,
  OTPFieldCanvas,
  otpFieldArgs,
} from './otp-field-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/OTPField/Variants',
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

/** For a code that others nearby should not read. */
export const Masked = meta.story({
  args: { defaultValue: '4829', mask: true },
})
