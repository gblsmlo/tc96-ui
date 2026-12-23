import type { Meta, StoryObj } from '@storybook/react-vite'
import { MagicLink6 as MagicLink6Block } from '@tc96/blocks/application/auth/magic-link/magic-link-6'
import { fn } from 'storybook/test'
import { authLogo, authProviders, gradientMedia } from './fixtures/auth-data'
import { magicLink6PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/magic-link/magic-link-6.ts'

const meta = {
  args: {
    ...magicLink6PtBr,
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
  title: 'Blocks/Application/Auth/MagicLink',
} satisfies Meta<typeof MagicLink6Block>

export default meta

type Story = StoryObj<typeof meta>

export const MagicLink6: Story = { name: 'MagicLink6' }
