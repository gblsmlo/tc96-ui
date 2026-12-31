import type { Meta, StoryObj } from '@storybook/react-vite'
import { MagicLink6 as MagicLink6Block } from '@tc96/blocks/auth/magic-link/magic-link-6'
import { fn } from 'storybook/test'
import { authLogo, authProviders, gradientMedia } from '../fixtures/auth-data'
import { magicLink6Labels } from '@tc96/locales/pt-BR/blocks/auth/magic-link'

const meta = {
  args: {
    labels: magicLink6Labels,
    logo: authLogo,
    media: gradientMedia,
    onProviderSelect: fn(),
    onSubmit: fn(),
    providers: authProviders,
    showProviders: true,
    signupHref: '/signup',
  },
  component: MagicLink6Block,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Auth/Magic Link',
} satisfies Meta<typeof MagicLink6Block>

export default meta

type Story = StoryObj<typeof meta>

export const MagicLink6: Story = { name: 'MagicLink6' }
