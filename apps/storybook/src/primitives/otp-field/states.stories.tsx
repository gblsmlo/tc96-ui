import { OTPField } from '@tc96/primitives/otp-field'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedOTPField,
  OTPFieldCanvas,
  otpFieldArgs,
} from './otp-field-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/OTPField/States',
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

/** The code cannot be typed yet; the user cannot focus a slot. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The code is fixed; the user can focus and copy it. */
export const ReadOnly = meta.story({
  args: { defaultValue: '482913', readOnly: true },
})

/** The code was refused; the user types another one. */
export const Invalid = meta.story({
  args: { defaultValue: '482910' },
  render: (args) => <ComposedOTPField {...args} invalid />,
})
