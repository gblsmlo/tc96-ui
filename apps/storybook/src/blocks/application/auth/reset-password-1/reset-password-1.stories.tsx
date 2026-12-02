import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResetPassword1 } from '@tc96/ui/blocks/application/auth/reset-password-1'
import { fn } from 'storybook/test'
import { authLogo } from '../fixtures/auth-data'

const meta = {
  args: {
    loginHref: '/login',
    logo: authLogo,
    onSubmit: fn(),
    passwordMinLength: 8,
    passwordSuggestions: ['lowercase', 'uppercase', 'number', 'symbol'],
  },
  component: ResetPassword1,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/ResetPassword/ResetPassword1',
} satisfies Meta<typeof ResetPassword1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'ResetPassword1',
}
