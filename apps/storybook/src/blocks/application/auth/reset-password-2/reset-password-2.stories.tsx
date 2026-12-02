import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResetPassword2 } from '@tc96/ui/blocks/application/auth/reset-password-2'
import { fn } from 'storybook/test'
import { authLogo } from '../fixtures/auth-data'

const meta = {
  args: {
    expiresIn: 581,
    loginHref: '/login',
    logo: authLogo,
    onRequestNewLink: fn(),
    onSubmit: fn(),
    passwordMinLength: 8,
    passwordSuggestions: ['lowercase', 'uppercase', 'number', 'symbol'],
  },
  component: ResetPassword2,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/ResetPassword/ResetPassword2',
} satisfies Meta<typeof ResetPassword2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'ResetPassword2',
}
