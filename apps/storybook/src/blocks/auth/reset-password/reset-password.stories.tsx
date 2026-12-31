import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResetPassword1 as ResetPassword1Block } from '@tc96/blocks/auth/reset-password/reset-password-1'
import { ResetPassword2 as ResetPassword2Block } from '@tc96/blocks/auth/reset-password/reset-password-2'
import { ResetPassword6 as ResetPassword6Block } from '@tc96/blocks/auth/reset-password/reset-password-6'
import { fn } from 'storybook/test'
import { authLogo, gradientMedia } from '../fixtures/auth-data'
import {
  resetPassword2Labels,
  resetPassword6Labels,
  resetPassword1Labels,
} from '@tc96/locales/pt-BR/blocks/auth/reset-password'

const meta = {
  args: {
    loginHref: '/login',
    logo: authLogo,
    onSubmit: fn(),
    passwordMinLength: 8,
    passwordSuggestions: ['lowercase', 'uppercase', 'number', 'symbol'],
  },
  component: ResetPassword1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    ResetPassword2: ResetPassword2Block,
    ResetPassword6: ResetPassword6Block,
  },
  title: 'Blocks/Auth/Reset Password',
} satisfies Meta<typeof ResetPassword1Block>

export default meta

type Story = StoryObj<typeof meta>

export const ResetPassword1: Story = {
  args: { labels: resetPassword1Labels },
  name: 'ResetPassword1',
}

export const ResetPassword2: Story = {
  name: 'ResetPassword2',
  parameters: { controls: { disable: true } },
  render: () => (
    <ResetPassword2Block
      labels={resetPassword2Labels}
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

export const ResetPassword6: Story = {
  name: 'ResetPassword6',
  parameters: { controls: { disable: true } },
  render: () => (
    <ResetPassword6Block
      labels={resetPassword6Labels}
      loginHref="/login"
      logo={authLogo}
      media={gradientMedia}
      onSubmit={() => undefined}
    />
  ),
}
