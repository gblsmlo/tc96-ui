import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login5 } from '@tc96/ui/blocks/application/auth/login-5'
import { fn } from 'storybook/test'
import { authLogo } from '../fixtures/auth-data'
import { loginMethods } from '../fixtures/login-5'

const meta = {
  args: {
    forgotPasswordHref: '/forgot-password',
    logo: authLogo,
    methods: loginMethods,
    onMethod: fn(),
    onMethodChange: fn(),
    onSubmit: fn(),
    signupHref: '/signup',
  },
  component: Login5,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Login/Login5',
} satisfies Meta<typeof Login5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Login5',
}
