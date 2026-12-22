import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResetPassword1 } from '@tc96/blocks/application/auth/reset-password/reset-password-1'
import { ResetPassword2 } from '@tc96/blocks/application/auth/reset-password/reset-password-2'
import { ResetPassword6 } from '@tc96/blocks/application/auth/reset-password/reset-password-6'
import { fn } from 'storybook/test'
import { authLogo, gradientMedia } from './fixtures/auth-data'

const meta = {
  args: {
    loginHref: '/login',
    logo: authLogo,
    onSubmit: fn(),
    passwordMinLength: 8,
    passwordSuggestions: ['lowercase', 'uppercase', 'number', 'symbol'],
  },
  component: ResetPassword1,
  parameters: { layout: 'fullscreen' },
  subcomponents: { ResetPassword2, ResetPassword6 },
  title: 'Blocks/Application/Auth/ResetPassword',
} satisfies Meta<typeof ResetPassword1>

export default meta

type Story = StoryObj<typeof meta>

export const Card: Story = {}

export const LinkCountdown: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <ResetPassword2
      expiresIn={581}
      loginHref="/login"
      logo={authLogo}
      onRequestNewLink={() => undefined}
      onSubmit={() => undefined}
      passwordMinLength={8}
      passwordSuggestions={['lowercase', 'uppercase', 'number', 'symbol']}
    />
  ),
}

export const MediaPanel: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <ResetPassword6
      loginHref="/login"
      logo={authLogo}
      media={gradientMedia}
      onSubmit={() => undefined}
    />
  ),
}
