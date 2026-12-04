import type { Meta, StoryObj } from '@storybook/react-vite'
import { ForgotPassword1 } from '@tc96/ui/blocks/application/auth/forgot-password-1'
import { ForgotPassword2 } from '@tc96/ui/blocks/application/auth/forgot-password-2'
import { fn } from 'storybook/test'
import { authLogo } from './fixtures/auth-data'

const meta = {
  args: {
    loginHref: '/login',
    logo: authLogo,
    onResend: fn(),
    onSubmit: fn(),
  },
  component: ForgotPassword1,
  parameters: { layout: 'fullscreen' },
  subcomponents: { ForgotPassword2 },
  title: 'Blocks/Application/Auth/ForgotPassword',
} satisfies Meta<typeof ForgotPassword1>

export default meta

type Story = StoryObj<typeof meta>

export const Card: Story = {}

export const Minimal: Story = {
  parameters: { controls: { disable: true } },
  render: () => <ForgotPassword2 onSubmit={() => undefined} />,
}
