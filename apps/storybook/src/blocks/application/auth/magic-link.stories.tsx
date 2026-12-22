import type { Meta, StoryObj } from '@storybook/react-vite'
import { MagicLink6 } from '@tc96/blocks/application/auth/magic-link/magic-link-6'
import { fn } from 'storybook/test'
import { authLogo, authProviders, gradientMedia } from './fixtures/auth-data'

const meta = {
  args: {
    logo: authLogo,
    media: gradientMedia,
    onProviderSelect: fn(),
    onSubmit: fn(),
    providers: authProviders,
    showProviders: true,
    signupHref: '/signup',
  },
  component: MagicLink6,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/MagicLink',
} satisfies Meta<typeof MagicLink6>

export default meta

type Story = StoryObj<typeof meta>

export const MediaPanel: Story = {}
