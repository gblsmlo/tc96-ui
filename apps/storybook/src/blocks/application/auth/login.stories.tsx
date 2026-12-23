import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login1 as Login1Block } from '@tc96/blocks/application/auth/login/login-1'
import { Login2 as Login2Block } from '@tc96/blocks/application/auth/login/login-2'
import { Login3 as Login3Block } from '@tc96/blocks/application/auth/login/login-3'
import { Login4 as Login4Block } from '@tc96/blocks/application/auth/login/login-4'
import { Login5 as Login5Block } from '@tc96/blocks/application/auth/login/login-5'
import { Login6 as Login6Block } from '@tc96/blocks/application/auth/login/login-6'
import { Login7 as Login7Block } from '@tc96/blocks/application/auth/login/login-7'
import { Login8 as Login8Block } from '@tc96/blocks/application/auth/login/login-8'
import { Login9 as Login9Block } from '@tc96/blocks/application/auth/login/login-9'
import { Login10 as Login10Block } from '@tc96/blocks/application/auth/login/login-10'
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
import { login1PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/login/login-1.ts'
import { login10PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/login/login-10.ts'
import { login2PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/login/login-2.ts'
import { login3PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/login/login-3.ts'
import { login4PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/login/login-4.ts'
import { login5PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/login/login-5.ts'
import { login6PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/login/login-6.ts'
import { login7PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/login/login-7.ts'
import { login8PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/login/login-8.ts'
import { login9PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/login/login-9.ts'
import { magicLink6PtBr } from '../../../vocabulary/pt-br/blocks/application/auth/magic-link/magic-link-6.ts'

const meta = {
  args: {
    forgotPasswordHref: '/forgot-password',
    logo: authLogo,
    onProviderSelect: fn(),
    onSubmit: fn(),
    providers: authProviders,
    signupHref: '/signup',
  },
  component: Login1Block,
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    Login2: Login2Block,
    Login3: Login3Block,
    Login4: Login4Block,
    Login5: Login5Block,
    Login6: Login6Block,
    Login7: Login7Block,
    Login8: Login8Block,
    Login9: Login9Block,
    Login10: Login10Block,
  },
  title: 'Blocks/Application/Auth/Login',
} satisfies Meta<typeof Login1Block>

export default meta

type Story = StoryObj<typeof meta>

export const Login1: Story = {
  args: { ...login1PtBr },
  name: 'Login1',
}

export const Login2: Story = {
  name: 'Login2',
  parameters: { controls: { disable: true } },
  render: () => <Login2Block {...login2PtBr} onSubmit={() => undefined} />,
}

export const Login3: Story = {
  name: 'Login3',
  parameters: { controls: { disable: true } },
  render: () => (
    <Login3Block
      {...login3PtBr}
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

export const Login4: Story = {
  name: 'Login4',
  parameters: { controls: { disable: true } },
  render: () => (
    <Login4Block
      {...login4PtBr}
      logo={authLogo}
      onProviderSelect={() => undefined}
      onResend={() => undefined}
      onSubmit={() => undefined}
      passwordLoginHref="/login"
      providers={authProviders}
    />
  ),
}

export const Login5: Story = {
  name: 'Login5',
  parameters: { controls: { disable: true } },
  render: () => (
    <Login5Block
      {...login5PtBr}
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

export const Login6: Story = {
  name: 'Login6',
  parameters: { controls: { disable: true } },
  render: () => (
    <Login6Block
      {...login6PtBr}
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

export const Login7: Story = {
  name: 'Login7',
  parameters: { controls: { disable: true } },
  render: () => (
    <Login7Block
      {...login7PtBr}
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

export const Login8: Story = {
  name: 'Login8',
  parameters: { controls: { disable: true } },
  render: () => (
    <Login8Block
      {...login8PtBr}
      logo={authLogo}
      media={login8Media}
      onProviderSelect={() => undefined}
      onSubmit={() => undefined}
      providers={authProviders}
    />
  ),
}

export const Login9: Story = {
  name: 'Login9',
  parameters: { controls: { disable: true } },
  render: () => (
    <Login9Block
      {...login9PtBr}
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

export const Login10: Story = {
  name: 'Login10',
  parameters: { controls: { disable: true } },
  render: () => (
    <Login10Block
      {...login10PtBr}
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
          {...magicLink6PtBr}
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
        <Login4Block
          {...login4PtBr}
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
        <Login6Block
          {...login6PtBr}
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
      <Login1Block
        {...login1PtBr}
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
  tags: ['!dev'],
}
