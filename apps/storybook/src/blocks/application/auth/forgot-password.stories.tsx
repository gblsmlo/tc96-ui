import type { Meta, StoryObj } from '@storybook/react-vite'
import { ForgotPassword1 } from '@tc96/blocks/application/auth/forgot-password/forgot-password-1'
import { ForgotPassword2 } from '@tc96/blocks/application/auth/forgot-password/forgot-password-2'
import { ForgotPassword6 } from '@tc96/blocks/application/auth/forgot-password/forgot-password-6'
import { fn } from 'storybook/test'
import { authLogo, gradientMedia } from './fixtures/auth-data'

const meta = {
  args: {
    loginHref: '/login',
    logo: authLogo,
    onResend: fn(),
    onSubmit: fn(),
  },
  component: ForgotPassword1,
  parameters: { layout: 'fullscreen' },
  subcomponents: { ForgotPassword2, ForgotPassword6 },
  title: 'Blocks/Application/Auth/ForgotPassword',
} satisfies Meta<typeof ForgotPassword1>

export default meta

type Story = StoryObj<typeof meta>

export const Card: Story = {}

export const Minimal: Story = {
  parameters: { controls: { disable: true } },
  render: () => <ForgotPassword2 onSubmit={() => undefined} />,
}

export const MediaPanel: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <ForgotPassword6
      loginHref="/login"
      logo={authLogo}
      media={gradientMedia}
      onResend={() => undefined}
      onSubmit={() => undefined}
    />
  ),
}
