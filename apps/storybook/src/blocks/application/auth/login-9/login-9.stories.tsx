import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login9 } from '@tc96/ui/blocks/application/auth/login-9'
import { fn } from 'storybook/test'
import { authLogo, authProviders } from '../fixtures/auth-data'
import {
  login9Brands,
  login9BrandsLabel,
  login9Testimonial,
} from '../fixtures/login-9'

const meta = {
  args: {
    brands: login9Brands,
    brandsLabel: login9BrandsLabel,
    logo: authLogo,
    onProviderSelect: fn(),
    onSubmit: fn(),
    providers: authProviders,
    testimonial: login9Testimonial,
  },
  component: Login9,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Login/Login9',
} satisfies Meta<typeof Login9>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Login9',
}
