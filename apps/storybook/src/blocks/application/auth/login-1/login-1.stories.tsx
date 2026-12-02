import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login1 } from '@tc96/ui/blocks/application/auth/login-1'
import { fn } from 'storybook/test'
import { authLogo, authProviders } from '../fixtures/auth-data'

const meta = {
  args: {
    forgotPasswordHref: '/forgot-password',
    logo: authLogo,
    onProviderSelect: fn(),
    onSubmit: fn(),
    providers: authProviders,
    signupHref: '/signup',
  },
  component: Login1,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Login/Login1',
} satisfies Meta<typeof Login1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Login1',
}
