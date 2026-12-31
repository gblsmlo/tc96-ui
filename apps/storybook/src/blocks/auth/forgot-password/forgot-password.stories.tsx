import type { Meta, StoryObj } from '@storybook/react-vite'
import { ForgotPassword1 as ForgotPassword1Block } from '@tc96/blocks/auth/forgot-password/forgot-password-1'
import { ForgotPassword2 as ForgotPassword2Block } from '@tc96/blocks/auth/forgot-password/forgot-password-2'
import { ForgotPassword6 as ForgotPassword6Block } from '@tc96/blocks/auth/forgot-password/forgot-password-6'
import { fn } from 'storybook/test'
import { authLogo, gradientMedia } from '../fixtures/auth-data'
import {
  forgotPassword2Labels,
  forgotPassword6Labels,
  forgotPassword1Labels,
} from '@tc96/locales/pt-BR/blocks/auth/forgot-password'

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
  title: 'Blocks/Auth/Forgot Password',
} satisfies Meta<typeof ForgotPassword1Block>

export default meta

type Story = StoryObj<typeof meta>

export const ForgotPassword1: Story = {
  args: { labels: forgotPassword1Labels },
  name: 'ForgotPassword1',
}

export const ForgotPassword2: Story = {
  name: 'ForgotPassword2',
  parameters: { controls: { disable: true } },
  render: () => (
    <ForgotPassword2Block
      labels={forgotPassword2Labels}
      onSubmit={() => undefined}
    />
  ),
}

export const ForgotPassword6: Story = {
  name: 'ForgotPassword6',
  parameters: { controls: { disable: true } },
  render: () => (
    <ForgotPassword6Block
      labels={forgotPassword6Labels}
      loginHref="/login"
      logo={authLogo}
      media={gradientMedia}
      onResend={() => undefined}
      onSubmit={() => undefined}
    />
  ),
}
