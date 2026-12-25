import type { Meta, StoryObj } from '@storybook/react-vite'
import { Otp1 as Otp1Block } from '@tc96/blocks/auth/otp/otp-1'
import { fn } from 'storybook/test'
import { authLogo } from '../fixtures/auth-data'
import { otp1PtBr } from '../../../vocabulary/pt-br/blocks/auth/otp/otp-1.ts'

const meta = {
  args: {
    ...otp1PtBr,
    destination: 'ana@acme.com',
    logo: authLogo,
    onResend: fn(),
    onSubmit: fn(),
  },
  component: Otp1Block,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Auth/OTP',
} satisfies Meta<typeof Otp1Block>

export default meta

type Story = StoryObj<typeof meta>

export const Otp1: Story = { name: 'Otp1' }
