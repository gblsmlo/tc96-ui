import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login3 } from '@tc96/ui/blocks/application/auth/login-3'
import { fn } from 'storybook/test'
import { authLogo, authProviders } from '../fixtures/auth-data'
import { testimonial } from '../fixtures/login-3'

const meta = {
  args: {
    aside: testimonial,
    forgotPasswordHref: '/forgot-password',
    logo: authLogo,
    onProviderSelect: fn(),
    onSubmit: fn(),
    providers: authProviders,
    signupHref: '/signup',
  },
  component: Login3,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Login/Login3',
} satisfies Meta<typeof Login3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Login3',
}
