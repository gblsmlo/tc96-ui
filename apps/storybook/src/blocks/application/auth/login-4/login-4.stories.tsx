import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login4 } from '@tc96/ui/blocks/application/auth/login-4'
import { fn } from 'storybook/test'
import { authLogo, authProviders } from '../fixtures/auth-data'

const meta = {
  args: {
    logo: authLogo,
    onProviderSelect: fn(),
    onResend: fn(),
    onSubmit: fn(),
    passwordLoginHref: '/login',
    providers: authProviders,
  },
  component: Login4,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Login/Login4',
} satisfies Meta<typeof Login4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Login4',
}
