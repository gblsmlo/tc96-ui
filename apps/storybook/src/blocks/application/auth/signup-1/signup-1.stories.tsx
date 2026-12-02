import type { Meta, StoryObj } from '@storybook/react-vite'
import { Signup1 } from '@tc96/ui/blocks/application/auth/signup-1'
import { fn } from 'storybook/test'
import { authLogo, authProviders } from '../fixtures/auth-data'

const meta = {
  args: {
    loginHref: '/login',
    logo: authLogo,
    onProviderSelect: fn(),
    onSubmit: fn(),
    passwordMinLength: 8,
    passwordSuggestions: ['lowercase', 'uppercase', 'number', 'symbol'],
    privacyHref: '/privacy',
    providers: authProviders,
    termsHref: '/terms',
  },
  component: Signup1,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Register/Register1',
} satisfies Meta<typeof Signup1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Signup1',
}
