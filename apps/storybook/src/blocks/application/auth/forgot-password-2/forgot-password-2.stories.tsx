import type { Meta, StoryObj } from '@storybook/react-vite'
import { ForgotPassword2 } from '@tc96/ui/blocks/application/auth/forgot-password-2'
import { fn } from 'storybook/test'

const meta = {
  args: {
    onSubmit: fn(),
  },
  component: ForgotPassword2,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/ForgotPassword/ForgotPassword2',
} satisfies Meta<typeof ForgotPassword2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'ForgotPassword2',
}
