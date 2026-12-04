import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResetPassword1 } from '@tc96/ui/blocks/application/auth/reset-password-1'
import { ResetPassword2 } from '@tc96/ui/blocks/application/auth/reset-password-2'
import { ResetPassword6 } from '@tc96/ui/blocks/application/auth/reset-password-6'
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

interface ResetPasswordPlaygroundArgs {
  error?: string
  frame: 'card' | 'split'
  onSubmit: (values: unknown) => void
  pending: boolean
}

export const Playground: StoryObj<ResetPasswordPlaygroundArgs> = {
  args: { frame: 'card', onSubmit: fn(), pending: false },
  argTypes: {
    error: { control: 'text' },
    frame: { control: 'inline-radio', options: ['card', 'split'] },
  },
  parameters: { controls: { include: ['frame', 'pending', 'error'] } },
  render: ({ error, frame, onSubmit, pending }) =>
    frame === 'split' ? (
      <ResetPassword6
        error={error}
        loginHref="/login"
        logo={authLogo}
        media={gradientMedia}
        onSubmit={onSubmit}
        pending={pending}
      />
    ) : (
      <ResetPassword1
        error={error}
        loginHref="/login"
        logo={authLogo}
        onSubmit={onSubmit}
        passwordMinLength={8}
        passwordSuggestions={['lowercase', 'uppercase', 'number', 'symbol']}
        pending={pending}
      />
    ),
}
