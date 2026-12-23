import type { Meta, StoryObj } from '@storybook/react-vite'
import { ForgotPassword1 as ForgotPassword1Block } from '@tc96/blocks/application/auth/forgot-password/forgot-password-1'
import { ForgotPassword2 as ForgotPassword2Block } from '@tc96/blocks/application/auth/forgot-password/forgot-password-2'
import { ForgotPassword6 as ForgotPassword6Block } from '@tc96/blocks/application/auth/forgot-password/forgot-password-6'
import { fn } from 'storybook/test'
import { authLogo, gradientMedia } from './fixtures/auth-data'
import { forgotPassword1PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/forgot-password/forgot-password-1.ts'
import { forgotPassword2PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/forgot-password/forgot-password-2.ts'
import { forgotPassword6PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/forgot-password/forgot-password-6.ts'

const meta = {
  args: {
    loginHref: '/login',
    logo: authLogo,
    onResend: fn(),
    onSubmit: fn(),
  },
  component: ForgotPassword1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    ForgotPassword2: ForgotPassword2Block,
    ForgotPassword6: ForgotPassword6Block,
  },
  title: 'Blocks/Application/Auth/ForgotPassword',
} satisfies Meta<typeof ForgotPassword1Block>

export default meta

type Story = StoryObj<typeof meta>

export const ForgotPassword1: Story = {
  args: { ...forgotPassword1PtBr },
  name: 'ForgotPassword1',
}

export const ForgotPassword2: Story = {
  name: 'ForgotPassword2',
  parameters: { controls: { disable: true } },
  render: () => (
    <ForgotPassword2Block {...forgotPassword2PtBr} onSubmit={() => undefined} />
  ),
}

export const ForgotPassword6: Story = {
  name: 'ForgotPassword6',
  parameters: { controls: { disable: true } },
  render: () => (
    <ForgotPassword6Block
      {...forgotPassword6PtBr}
      loginHref="/login"
      logo={authLogo}
      media={gradientMedia}
      onResend={() => undefined}
      onSubmit={() => undefined}
    />
  ),
}
