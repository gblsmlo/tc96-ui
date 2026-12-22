import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login1 } from '@tc96/blocks/application/auth/login/login-1'
import { Login2 } from '@tc96/blocks/application/auth/login/login-2'
import { Login3 } from '@tc96/blocks/application/auth/login/login-3'
import { Login4 } from '@tc96/blocks/application/auth/login/login-4'
import { Login5 } from '@tc96/blocks/application/auth/login/login-5'
import { Login6 } from '@tc96/blocks/application/auth/login/login-6'
import { Login7 } from '@tc96/blocks/application/auth/login/login-7'
import { Login8 } from '@tc96/blocks/application/auth/login/login-8'
import { Login9 } from '@tc96/blocks/application/auth/login/login-9'
import { Login10 } from '@tc96/blocks/application/auth/login/login-10'
import { MagicLink6 } from '@tc96/blocks/application/auth/magic-link/magic-link-6'
import { fn } from 'storybook/test'
import { authLogo, authProviders, gradientMedia } from './fixtures/auth-data'
import { testimonial } from './fixtures/login-3'
import { loginMethods } from './fixtures/login-5'
import { footerLinks } from './fixtures/login-7'
import { login8Media } from './fixtures/login-8'
import {
  login9Brands,
  login9BrandsLabel,
  login9Testimonial,
} from './fixtures/login-9'
import {
  login10FooterLinks,
  login10Rating,
  login10Testimonials,
} from './fixtures/login-10'

const meta = {
  args: {
    forgotPasswordHref: '/forgot-password',
    logo: authLogo,
    onProviderSelect: fn(),
    onSubmit: fn(),
    providers: authProviders,
    signupHref: '/signup',
  },
  component: Login1,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    Login2,
    Login3,
    Login4,
    Login5,
    Login6,
    Login7,
    Login8,
    Login9,
    Login10,
  },
  title: 'Blocks/Application/Auth/Login',
} satisfies Meta<typeof Login1>

export default meta

type Story = StoryObj<typeof meta>

export const Card: Story = {}

export const Minimal: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Login2 onSubmit={() => undefined} />,
}

export const SplitScreen: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Login3
      aside={testimonial}
      forgotPasswordHref="/forgot-password"
      logo={authLogo}
      onProviderSelect={() => undefined}
      onSubmit={() => undefined}
      providers={authProviders}
      signupHref="/signup"
    />
  ),
}

export const MagicLink: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Login4
      logo={authLogo}
      onProviderSelect={() => undefined}
      onResend={() => undefined}
      onSubmit={() => undefined}
      passwordLoginHref="/login"
      providers={authProviders}
    />
  ),
}

export const MethodPicker: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Login5
      forgotPasswordHref="/forgot-password"
      logo={authLogo}
      methods={loginMethods}
      onMethod={() => undefined}
      onMethodChange={() => undefined}
      onSubmit={() => undefined}
      signupHref="/signup"
    />
  ),
}

export const MediaPanel: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Login6
      forgotPasswordHref="/forgot-password"
      logo={authLogo}
      media={gradientMedia}
      onProviderSelect={() => undefined}
      onSubmit={() => undefined}
      providers={authProviders}
      showProviders
      signupHref="/signup"
    />
  ),
}

export const FooterLinks: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Login7
      footerLinks={footerLinks}
      forgotPasswordHref="/forgot-password"
      logo={authLogo}
      onProviderSelect={() => undefined}
      onSubmit={() => undefined}
      providers={authProviders}
      signupHref="/signup"
    />
  ),
}

export const MagicLinkMedia: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Login8
      logo={authLogo}
      media={login8Media}
      onProviderSelect={() => undefined}
      onSubmit={() => undefined}
      providers={authProviders}
    />
  ),
}

export const MagicLinkTestimonial: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Login9
      brands={login9Brands}
      brandsLabel={login9BrandsLabel}
      logo={authLogo}
      onProviderSelect={() => undefined}
      onSubmit={() => undefined}
      providers={authProviders}
      testimonial={login9Testimonial}
    />
  ),
}

export const TestimonialCarousel: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Login10
      copyright="© 2026 Acme"
      footerLinks={login10FooterLinks}
      forgotPasswordHref="/forgot-password"
      logo={authLogo}
      onProviderSelect={() => undefined}
      onSubmit={() => undefined}
      proof="Mais de 2.000 times confiam na Acme"
      providers={[...authProviders, { id: 'microsoft', label: 'Microsoft' }]}
      rating={login10Rating}
      signupHref="/signup"
      testimonials={login10Testimonials}
    />
  ),
}

interface LoginPlaygroundArgs {
  error?: string
  frame: 'card' | 'split'
  onProviderSelect: (id: string) => void
  onSubmit: (values: unknown) => void
  pending: boolean
  sent: boolean
  signIn: 'password' | 'magic-link'
}

export const Playground: StoryObj<LoginPlaygroundArgs> = {
  args: {
    frame: 'card',
    onProviderSelect: fn(),
    onSubmit: fn(),
    pending: false,
    sent: false,
    signIn: 'password',
  },
  argTypes: {
    error: { control: 'text' },
    frame: { control: 'inline-radio', options: ['card', 'split'] },
    signIn: { control: 'inline-radio', options: ['password', 'magic-link'] },
  },
  parameters: {
    controls: { include: ['signIn', 'frame', 'sent', 'pending', 'error'] },
  },
  render: ({
    error,
    frame,
    onProviderSelect,
    onSubmit,
    pending,
    sent,
    signIn,
  }) => {
    if (signIn === 'magic-link' && frame === 'split') {
      return (
        <MagicLink6
          destination="ana@acme.com"
          error={error}
          logo={authLogo}
          media={gradientMedia}
          onProviderSelect={onProviderSelect}
          onReset={() => undefined}
          onSubmit={onSubmit}
          pending={pending}
          providers={authProviders}
          sent={sent}
          signupHref="/signup"
        />
      )
    }
    if (signIn === 'magic-link') {
      return (
        <Login4
          destination="ana@acme.com"
          error={error}
          logo={authLogo}
          onProviderSelect={onProviderSelect}
          onSubmit={onSubmit}
          passwordLoginHref="/login"
          pending={pending}
          providers={authProviders}
          sent={sent}
        />
      )
    }
    if (frame === 'split') {
      return (
        <Login6
          error={error}
          forgotPasswordHref="/forgot-password"
          logo={authLogo}
          media={gradientMedia}
          onProviderSelect={onProviderSelect}
          onSubmit={onSubmit}
          pending={pending}
          providers={authProviders}
          signupHref="/signup"
        />
      )
    }
    return (
      <Login1
        error={error}
        forgotPasswordHref="/forgot-password"
        logo={authLogo}
        onProviderSelect={onProviderSelect}
        onSubmit={onSubmit}
        pending={pending}
        providers={authProviders}
        signupHref="/signup"
      />
    )
  },
}
