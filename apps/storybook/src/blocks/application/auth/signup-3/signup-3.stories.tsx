import type { Meta, StoryObj } from '@storybook/react-vite'
import { Signup3 } from '@tc96/ui/blocks/application/auth/signup-3'
import { fn } from 'storybook/test'
import { authLogo, authProviders } from '../fixtures/auth-data'
import { signup3Brands, signup3Heading } from '../fixtures/signup-3'

const meta = {
  args: {
    badge: 'Novo: relatórios com IA',
    brands: signup3Brands,
    brandsLabel: 'Times que já vendem mais com a Acme',
    labels: { heading: signup3Heading },
    loginHref: '/login',
    logo: authLogo,
    onProviderSelect: fn(),
    onSubmit: fn(),
    privacyHref: '/privacy',
    providers: authProviders,
    termsHref: '/terms',
  },
  component: Signup3,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Register/Register3',
} satisfies Meta<typeof Signup3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Signup3',
}
