import type { Meta, StoryObj } from '@storybook/react-vite'
import { Otp1 as Otp1Block } from '@tc96/blocks/application/auth/otp/otp-1'
import { fn } from 'storybook/test'
import { authLogo } from './fixtures/auth-data'

const meta = {
  args: {
    destination: 'ana@acme.com',
    logo: authLogo,
    onResend: fn(),
    onSubmit: fn(),
  },
  component: Otp1Block,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Otp',
} satisfies Meta<typeof Otp1Block>

export default meta

type Story = StoryObj<typeof meta>

export const Otp1: Story = { name: 'Otp1' }
