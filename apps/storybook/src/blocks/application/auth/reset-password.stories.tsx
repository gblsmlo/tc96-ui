import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResetPassword1 as ResetPassword1Block } from '@tc96/blocks/application/auth/reset-password/reset-password-1'
import { ResetPassword2 as ResetPassword2Block } from '@tc96/blocks/application/auth/reset-password/reset-password-2'
import { ResetPassword6 as ResetPassword6Block } from '@tc96/blocks/application/auth/reset-password/reset-password-6'
import { fn } from 'storybook/test'
import { authLogo, gradientMedia } from './fixtures/auth-data'
import { resetPassword1PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/reset-password/reset-password-1.ts'
import { resetPassword2PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/reset-password/reset-password-2.ts'
import { resetPassword6PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/reset-password/reset-password-6.ts'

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
  title: 'Blocks/Application/Auth/ResetPassword',
} satisfies Meta<typeof ResetPassword1Block>

export default meta

type Story = StoryObj<typeof meta>

export const ResetPassword1: Story = {
  args: { ...resetPassword1PtBr },
  name: 'ResetPassword1',
}

export const ResetPassword2: Story = {
  name: 'ResetPassword2',
  parameters: { controls: { disable: true } },
  render: () => (
    <ResetPassword2Block
      {...resetPassword2PtBr}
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
      {...resetPassword6PtBr}
      loginHref="/login"
      logo={authLogo}
      media={gradientMedia}
      onSubmit={() => undefined}
    />
  ),
}
