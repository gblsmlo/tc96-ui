import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login8 } from '@tc96/ui/blocks/application/auth/login-8'
import { fn } from 'storybook/test'
import { authLogo, authProviders } from '../fixtures/auth-data'
import { login8Media } from '../fixtures/login-8'

const meta = {
  args: {
    logo: authLogo,
    media: login8Media,
    onProviderSelect: fn(),
    onSubmit: fn(),
    providers: authProviders,
  },
  component: Login8,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Login/Login8',
} satisfies Meta<typeof Login8>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Login8',
}
