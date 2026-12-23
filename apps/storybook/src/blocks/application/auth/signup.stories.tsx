import type { Meta, StoryObj } from '@storybook/react-vite'
import { Signup1 as Signup1Block } from '@tc96/blocks/application/auth/signup/signup-1'
import { Signup2 as Signup2Block } from '@tc96/blocks/application/auth/signup/signup-2'
import { Signup3 as Signup3Block } from '@tc96/blocks/application/auth/signup/signup-3'
import { Signup6 as Signup6Block } from '@tc96/blocks/application/auth/signup/signup-6'
import { fn } from 'storybook/test'
import { authLogo, authProviders, gradientMedia } from './fixtures/auth-data'
import { signup3Brands, signup3Heading } from './fixtures/signup-3'
import { signup1PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/signup/signup-1.ts'
import { signup2PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/signup/signup-2.ts'
import { signup3PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/signup/signup-3.ts'
import { signup6PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/signup/signup-6.ts'

const meta = {
  args: {
    loginHref: '/login',
    logo: authLogo,
    onProviderSelect: fn(),
    onSubmit: fn(),
    passwordMinLength: 8,
    passwordSuggestions: ['lowercase', 'uppercase', 'number', 'symbol'],
    privacyHref: '/privacy',
    providers: authProviders,
    termsHref: '/terms',
  },
  component: Signup1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    Signup2: Signup2Block,
    Signup3: Signup3Block,
    Signup6: Signup6Block,
  },
  title: 'Blocks/Application/Auth/Signup',
} satisfies Meta<typeof Signup1Block>

export default meta

type Story = StoryObj<typeof meta>

export const Signup1: Story = {
  args: { ...signup1PtBr },
  name: 'Signup1',
}

export const Signup2: Story = {
  name: 'Signup2',
  parameters: { controls: { disable: true } },
  render: () => (
    <Signup2Block
      {...signup2PtBr}
      onSubmit={() => undefined}
      passwordMinLength={8}
      passwordSuggestions={['lowercase', 'uppercase', 'number', 'symbol']}
    />
  ),
}

export const Signup3: Story = {
  name: 'Signup3',
  parameters: { controls: { disable: true } },
  render: () => (
    <Signup3Block
      badge="Novo: relatórios com IA"
      brands={signup3Brands}
      brandsLabel="Times que já vendem mais com a Acme"
      labels={{ ...signup3PtBr.labels, heading: signup3Heading }}
      loginHref="/login"
      logo={authLogo}
      onProviderSelect={() => undefined}
      onSubmit={() => undefined}
      privacyHref="/privacy"
      providers={authProviders}
      termsHref="/terms"
    />
  ),
}

export const Signup6: Story = {
  name: 'Signup6',
  parameters: { controls: { disable: true } },
  render: () => (
    <Signup6Block
      {...signup6PtBr}
      loginHref="/login"
      logo={authLogo}
      media={gradientMedia}
      onProviderSelect={() => undefined}
      onSubmit={() => undefined}
      privacyHref="/privacy"
      providers={authProviders}
      showProviders
      termsHref="/terms"
    />
  ),
}
