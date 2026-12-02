import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login2 } from '@tc96/ui/blocks/application/auth/login-2'
import { fn } from 'storybook/test'

const meta = {
  args: {
    onSubmit: fn(),
  },
  component: Login2,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Login/Login2',
} satisfies Meta<typeof Login2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Login2',
}
