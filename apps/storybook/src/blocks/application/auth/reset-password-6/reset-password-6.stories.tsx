import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResetPassword6 } from '@tc96/ui/blocks/application/auth/reset-password-6'
import { fn } from 'storybook/test'
import { authLogo, gradientMedia } from '../fixtures/auth-data'

const meta = {
  args: {
    loginHref: '/login',
    logo: authLogo,
    media: gradientMedia,
    onSubmit: fn(),
  },
  component: ResetPassword6,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/ResetPassword/ResetPassword6',
} satisfies Meta<typeof ResetPassword6>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'ResetPassword6',
}
