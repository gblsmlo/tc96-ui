import type { Meta, StoryObj } from '@storybook/react-vite'
import { Login1 as Login1Block } from '@tc96/blocks/auth/login/login-1'
import { Login2 as Login2Block } from '@tc96/blocks/auth/login/login-2'
import { Login3 as Login3Block } from '@tc96/blocks/auth/login/login-3'
import { Login4 as Login4Block } from '@tc96/blocks/auth/login/login-4'
import { Login5 as Login5Block } from '@tc96/blocks/auth/login/login-5'
import { Login6 as Login6Block } from '@tc96/blocks/auth/login/login-6'
import { Login7 as Login7Block } from '@tc96/blocks/auth/login/login-7'
import { Login8 as Login8Block } from '@tc96/blocks/auth/login/login-8'
import { Login9 as Login9Block } from '@tc96/blocks/auth/login/login-9'
import { Login10 as Login10Block } from '@tc96/blocks/auth/login/login-10'
import { fn } from 'storybook/test'
import { authLogo, authProviders, gradientMedia } from '../fixtures/auth-data'
import { testimonial } from '../fixtures/login-3'
import { loginMethods } from '../fixtures/login-5'
import { footerLinks } from '../fixtures/login-7'
import { login8Media } from '../fixtures/login-8'
import {
  login9Brands,
  login9BrandsLabel,
  login9Testimonial,
} from '../fixtures/login-9'
import {
  login10FooterLinks,
  login10Rating,
  login10Testimonials,
} from '../fixtures/login-10'
import {
  login2Labels,
  login3Labels,
  login4Labels,
  login5Labels,
  login6Labels,
  login7Labels,
  login8Labels,
  login9Labels,
  login10Labels,
  login1Labels,
} from '@tc96/locales/pt-BR/blocks/auth/login'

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
  title: 'Blocks/Auth/Login',
} satisfies Meta<typeof Login1Block>

export default meta

type Story = StoryObj<typeof meta>

export const Login1: Story = {
  args: { labels: login1Labels },
  name: 'Login1',
}

export const Login2: Story = {
  name: 'Login2',
  parameters: { controls: { disable: true } },
  render: () => (
    <Login2Block labels={login2Labels} onSubmit={() => undefined} />
  ),
}

export const Login3: Story = {
  name: 'Login3',
  parameters: { controls: { disable: true } },
  render: () => (
    <Login3Block
      labels={login3Labels}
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
      labels={login4Labels}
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
      labels={login5Labels}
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
      labels={login6Labels}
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
      labels={login7Labels}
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
      labels={login8Labels}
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
      labels={login9Labels}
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
      labels={login10Labels}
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
