import type { Meta, StoryObj } from '@storybook/react-vite'
import { Otp1 } from '@tc96/ui/blocks/application/auth/otp-1'
import { fn } from 'storybook/test'
import { authLogo } from '../fixtures/auth-data'

const meta = {
  args: {
    destination: 'ana@acme.com',
    logo: authLogo,
    onResend: fn(),
    onSubmit: fn(),
  },
  component: Otp1,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Otp1',
} satisfies Meta<typeof Otp1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Otp1',
}
