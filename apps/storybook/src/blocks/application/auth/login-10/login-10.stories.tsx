import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login10 } from '@tc96/ui/blocks/application/auth/login-10'
import { fn } from 'storybook/test'
import { authLogo, authProviders } from '../fixtures/auth-data'
import {
  login10FooterLinks,
  login10Rating,
  login10Testimonials,
} from '../fixtures/login-10'

const meta = {
  args: {
    copyright: '© 2026 Acme',
    footerLinks: login10FooterLinks,
    forgotPasswordHref: '/forgot-password',
    logo: authLogo,
    onProviderSelect: fn(),
    onSubmit: fn(),
    proof: 'Mais de 2.000 times confiam na Acme',
    providers: [...authProviders, { id: 'microsoft', label: 'Microsoft' }],
    rating: login10Rating,
    signupHref: '/signup',
    testimonials: login10Testimonials,
  },
  component: Login10,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Login/Login10',
} satisfies Meta<typeof Login10>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Login10',
}
