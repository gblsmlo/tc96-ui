import type { Meta, StoryObj } from '@storybook/react-vite'
import { Signup1 } from '@tc96/ui/blocks/application/auth/signup-1'
import { Signup2 } from '@tc96/ui/blocks/application/auth/signup-2'
import { Signup3 } from '@tc96/ui/blocks/application/auth/signup-3'
import { Signup6 } from '@tc96/ui/blocks/application/auth/signup-6'
import { fn } from 'storybook/test'
import { authLogo, authProviders, gradientMedia } from './fixtures/auth-data'
import { signup3Brands, signup3Heading } from './fixtures/signup-3'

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
  component: Signup1,
  parameters: { layout: 'fullscreen' },
  subcomponents: { Signup2, Signup3, Signup6 },
  title: 'Blocks/Application/Auth/Signup',
} satisfies Meta<typeof Signup1>

export default meta

type Story = StoryObj<typeof meta>

export const Card: Story = {}

export const Minimal: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Signup2
      onSubmit={() => undefined}
      passwordMinLength={8}
      passwordSuggestions={['lowercase', 'uppercase', 'number', 'symbol']}
    />
  ),
}

export const Trial: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Signup3
      badge="Novo: relatórios com IA"
      brands={signup3Brands}
      brandsLabel="Times que já vendem mais com a Acme"
      labels={{ heading: signup3Heading }}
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

export const MediaPanel: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Signup6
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

interface SignupPlaygroundArgs {
  error?: string
  frame: 'card' | 'split'
  onProviderSelect: (id: string) => void
  onSubmit: (values: unknown) => void
  pending: boolean
}

export const Playground: StoryObj<SignupPlaygroundArgs> = {
  args: {
    frame: 'card',
    onProviderSelect: fn(),
    onSubmit: fn(),
    pending: false,
  },
  argTypes: {
    error: { control: 'text' },
    frame: { control: 'inline-radio', options: ['card', 'split'] },
  },
  parameters: { controls: { include: ['frame', 'pending', 'error'] } },
  render: ({ error, frame, onProviderSelect, onSubmit, pending }) =>
    frame === 'split' ? (
      <Signup6
        error={error}
        loginHref="/login"
        logo={authLogo}
        media={gradientMedia}
        onProviderSelect={onProviderSelect}
        onSubmit={onSubmit}
        pending={pending}
        privacyHref="/privacy"
        providers={authProviders}
        termsHref="/terms"
      />
    ) : (
      <Signup1
        error={error}
        loginHref="/login"
        logo={authLogo}
        onProviderSelect={onProviderSelect}
        onSubmit={onSubmit}
        passwordMinLength={8}
        passwordSuggestions={['lowercase', 'uppercase', 'number', 'symbol']}
        pending={pending}
        privacyHref="/privacy"
        providers={authProviders}
        termsHref="/terms"
      />
    ),
}
