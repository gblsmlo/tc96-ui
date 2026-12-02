import type { Meta, StoryObj } from '@storybook/react-vite'
import { Signup6 } from '@tc96/ui/blocks/application/auth/signup-6'
import { fn } from 'storybook/test'
import { authLogo, authProviders, gradientMedia } from '../fixtures/auth-data'

const meta = {
  args: {
    loginHref: '/login',
    logo: authLogo,
    media: gradientMedia,
    onProviderSelect: fn(),
    onSubmit: fn(),
    privacyHref: '/privacy',
    providers: authProviders,
    showProviders: true,
    termsHref: '/terms',
  },
  component: Signup6,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Register/Register6',
} satisfies Meta<typeof Signup6>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Signup6',
}
