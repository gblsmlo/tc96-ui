import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login6 } from '@tc96/ui/blocks/application/auth/login-6'
import { fn } from 'storybook/test'
import { authLogo, authProviders, gradientMedia } from '../fixtures/auth-data'

const meta = {
  args: {
    forgotPasswordHref: '/forgot-password',
    logo: authLogo,
    media: gradientMedia,
    onProviderSelect: fn(),
    onSubmit: fn(),
    providers: authProviders,
    showProviders: true,
    signupHref: '/signup',
  },
  component: Login6,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Login/Login6',
} satisfies Meta<typeof Login6>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Login6',
}
