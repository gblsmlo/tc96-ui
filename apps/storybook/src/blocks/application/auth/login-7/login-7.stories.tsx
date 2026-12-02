import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login7 } from '@tc96/ui/blocks/application/auth/login-7'
import { fn } from 'storybook/test'
import { authLogo, authProviders } from '../fixtures/auth-data'
import { footerLinks } from '../fixtures/login-7'

const meta = {
  args: {
    footerLinks,
    forgotPasswordHref: '/forgot-password',
    logo: authLogo,
    onProviderSelect: fn(),
    onSubmit: fn(),
    providers: authProviders,
    signupHref: '/signup',
  },
  component: Login7,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Login/Login7',
} satisfies Meta<typeof Login7>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Login7',
}
