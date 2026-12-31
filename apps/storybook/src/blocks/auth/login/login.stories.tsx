import {
  ArrowRightIcon,
  EnvelopeSimpleIcon,
  EyeIcon,
  EyeSlashIcon,
  StarIcon,
} from '@phosphor-icons/react'
import {
  login1Labels,
  login10Labels,
  login2Labels,
  login3Labels,
  login4Labels,
  login5Labels,
  login6Labels,
  login7Labels,
  login8Labels,
  login9Labels,
} from '@tc96/locales/pt-BR/blocks/auth/login'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Input } from '@tc96/primitives/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/primitives/input-group'
import { Separator } from '@tc96/primitives/separator'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { brand, providers } from '../fixtures/auth.tsx'
import {
  login10Footer,
  login10Proof,
  login10Providers,
  login10Testimonials,
  login3Testimonial,
  login5Methods,
  login7FooterLinks,
  login8Tagline,
  login9Customers,
  login9Testimonial,
} from './fixtures/login.tsx'

/** Pages where a person signs in: with a password, with a link sent by e-mail or with another service. */
const meta = preview.meta({
  args: { onFormSubmit: fn() },
  component: Form,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Auth/Login',
})

/** For signing in with a password or another service, on a page with a single card. */
export const Login1 = meta.story({
  name: 'Login1',
  render: function Render({ onFormSubmit }) {
    const [passwordVisible, setPasswordVisible] = useState(false)

    return (
      <Stack
        align="center"
        className="min-h-svh p-4 sm:p-6"
        gap="6"
        justify="center"
        render={<main />}
      >
        <Stack align="center" direction="row">
          <IconFrame
            className="bg-primary text-primary-foreground"
            shape="rounded"
            size="sm"
          >
            <brand.icon className="size-5" />
          </IconFrame>
          <Text weight="medium">{brand.name}</Text>
        </Stack>
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle render={<h1 />}>{login1Labels.title}</CardTitle>
            <CardDescription>{login1Labels.description}</CardDescription>
          </CardHeader>
          <CardPanel render={<Stack gap="4" />}>
            <Grid className="min-w-0 sm:grid-cols-2" render={<fieldset />}>
              <legend className="sr-only">{login1Labels.providersGroup}</legend>
              {providers.map((provider) => (
                <Button
                  aria-label={login1Labels.providerContinue(provider.label)}
                  key={provider.id}
                  variant="secondary"
                >
                  {provider.icon}
                  {provider.label}
                </Button>
              ))}
            </Grid>
            <Stack align="center" aria-hidden="true" direction="row" gap="3">
              <Separator className="flex-1" />
              <Text foreground="muted" size="xs">
                {login1Labels.providersSeparator}
              </Text>
              <Separator className="flex-1" />
            </Stack>
            <Form onFormSubmit={onFormSubmit}>
              <Field name="email">
                <FieldLabel>{login1Labels.email}</FieldLabel>
                <Input autoComplete="username" required type="email" />
                <FieldError />
              </Field>
              <Field name="password">
                <Stack
                  align="center"
                  className="w-full"
                  direction="row"
                  justify="between"
                >
                  <FieldLabel>{login1Labels.password}</FieldLabel>
                  <Button
                    className="underline"
                    render={<a href="/forgot-password" />}
                    size="sm"
                    variant="link"
                  >
                    {login1Labels.forgotPassword}
                  </Button>
                </Stack>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="current-password"
                    required
                    type={passwordVisible ? 'text' : 'password'}
                  />
                  <InputGroupAddon align="inline-end">
                    <Button
                      aria-label={
                        passwordVisible
                          ? login1Labels.hidePassword
                          : login1Labels.showPassword
                      }
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      size="sm"
                      title={
                        passwordVisible
                          ? login1Labels.hidePassword
                          : login1Labels.showPassword
                      }
                      variant="ghost"
                    >
                      {passwordVisible ? (
                        <EyeSlashIcon aria-hidden="true" />
                      ) : (
                        <EyeIcon aria-hidden="true" />
                      )}
                    </Button>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError />
              </Field>
              <Field name="remember">
                <FieldLabel>
                  <Checkbox />
                  {login1Labels.remember}
                </FieldLabel>
              </Field>
              <Button type="submit">{login1Labels.submit}</Button>
            </Form>
          </CardPanel>
        </Card>
        <Stack align="center" direction="row" gap="1" wrap>
          <Text foreground="muted" size="sm">
            {login1Labels.noAccount}
          </Text>
          <Button
            className="underline"
            render={<a href="/signup" />}
            size="sm"
            variant="link"
          >
            {login1Labels.signup}
          </Button>
        </Stack>
      </Stack>
    )
  },
})

/** For an internal tool whose accounts come from an administrator: only e-mail and password. */
export const Login2 = meta.story({
  name: 'Login2',
  render: function Render({ onFormSubmit }) {
    const [passwordVisible, setPasswordVisible] = useState(false)

    return (
      <Stack
        align="center"
        className="min-h-svh p-4 sm:p-6"
        gap="6"
        justify="center"
        render={<main />}
      >
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle render={<h1 />}>{login2Labels.title}</CardTitle>
            <CardDescription>{login2Labels.description}</CardDescription>
          </CardHeader>
          <CardPanel>
            <Form onFormSubmit={onFormSubmit}>
              <Field name="email">
                <FieldLabel>{login2Labels.email}</FieldLabel>
                <Input autoComplete="username" required type="email" />
                <FieldError />
              </Field>
              <Field name="password">
                <FieldLabel>{login2Labels.password}</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="current-password"
                    required
                    type={passwordVisible ? 'text' : 'password'}
                  />
                  <InputGroupAddon align="inline-end">
                    <Button
                      aria-label={
                        passwordVisible
                          ? login2Labels.hidePassword
                          : login2Labels.showPassword
                      }
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      size="sm"
                      title={
                        passwordVisible
                          ? login2Labels.hidePassword
                          : login2Labels.showPassword
                      }
                      variant="ghost"
                    >
                      {passwordVisible ? (
                        <EyeSlashIcon aria-hidden="true" />
                      ) : (
                        <EyeIcon aria-hidden="true" />
                      )}
                    </Button>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError />
              </Field>
              <Button type="submit">{login2Labels.submit}</Button>
            </Form>
          </CardPanel>
        </Card>
      </Stack>
    )
  },
})

/** For signing in beside what a customer says of the product, which leaves on a small screen. */
export const Login3 = meta.story({
  name: 'Login3',
  render: function Render({ onFormSubmit }) {
    const [passwordVisible, setPasswordVisible] = useState(false)

    return (
      <Grid className="min-h-svh md:grid-cols-2" gap="0">
        <Stack
          align="center"
          className="p-4 sm:p-6"
          gap="6"
          justify="center"
          render={<main />}
        >
          <Stack align="center" direction="row">
            <IconFrame
              className="bg-primary text-primary-foreground"
              shape="rounded"
              size="sm"
            >
              <brand.icon className="size-5" />
            </IconFrame>
            <Text weight="medium">{brand.name}</Text>
          </Stack>
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle render={<h1 />}>{login3Labels.title}</CardTitle>
              <CardDescription>{login3Labels.description}</CardDescription>
            </CardHeader>
            <CardPanel render={<Stack gap="4" />}>
              <Grid className="min-w-0 sm:grid-cols-2" render={<fieldset />}>
                <legend className="sr-only">
                  {login3Labels.providersGroup}
                </legend>
                {providers.map((provider) => (
                  <Button
                    aria-label={login3Labels.providerContinue(provider.label)}
                    key={provider.id}
                    variant="secondary"
                  >
                    {provider.icon}
                    {provider.label}
                  </Button>
                ))}
              </Grid>
              <Stack align="center" aria-hidden="true" direction="row" gap="3">
                <Separator className="flex-1" />
                <Text foreground="muted" size="xs">
                  {login3Labels.providersSeparator}
                </Text>
                <Separator className="flex-1" />
              </Stack>
              <Form onFormSubmit={onFormSubmit}>
                <Field name="email">
                  <FieldLabel>{login3Labels.email}</FieldLabel>
                  <Input autoComplete="username" required type="email" />
                  <FieldError />
                </Field>
                <Field name="password">
                  <Stack
                    align="center"
                    className="w-full"
                    direction="row"
                    justify="between"
                  >
                    <FieldLabel>{login3Labels.password}</FieldLabel>
                    <Button
                      className="underline"
                      render={<a href="/forgot-password" />}
                      size="sm"
                      variant="link"
                    >
                      {login3Labels.forgotPassword}
                    </Button>
                  </Stack>
                  <InputGroup>
                    <InputGroupInput
                      autoComplete="current-password"
                      required
                      type={passwordVisible ? 'text' : 'password'}
                    />
                    <InputGroupAddon align="inline-end">
                      <Button
                        aria-label={
                          passwordVisible
                            ? login3Labels.hidePassword
                            : login3Labels.showPassword
                        }
                        onClick={() => setPasswordVisible(!passwordVisible)}
                        size="sm"
                        title={
                          passwordVisible
                            ? login3Labels.hidePassword
                            : login3Labels.showPassword
                        }
                        variant="ghost"
                      >
                        {passwordVisible ? (
                          <EyeSlashIcon aria-hidden="true" />
                        ) : (
                          <EyeIcon aria-hidden="true" />
                        )}
                      </Button>
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldError />
                </Field>
                <Field name="remember">
                  <FieldLabel>
                    <Checkbox />
                    {login3Labels.remember}
                  </FieldLabel>
                </Field>
                <Button type="submit">{login3Labels.submit}</Button>
              </Form>
            </CardPanel>
          </Card>
          <Stack align="center" direction="row" gap="1" wrap>
            <Text foreground="muted" size="sm">
              {login3Labels.noAccount}
            </Text>
            <Button
              className="underline"
              render={<a href="/signup" />}
              size="sm"
              variant="link"
            >
              {login3Labels.signup}
            </Button>
          </Stack>
        </Stack>
        <aside
          aria-label={login3Labels.asideLabel}
          className="hidden content-center bg-muted p-10 md:block"
        >
          <Stack className="mx-auto max-w-md" gap="4" render={<figure />}>
            <Text render={<blockquote />} size="xl" weight="medium">
              {login3Testimonial.quote}
            </Text>
            <Text foreground="muted" render={<figcaption />} size="sm">
              {login3Testimonial.author}
            </Text>
          </Stack>
        </aside>
      </Grid>
    )
  },
})

/** For signing in without a password: the person asks for a link by e-mail, and can still go back to the password. */
export const Login4 = meta.story({
  name: 'Login4',
  render: ({ onFormSubmit }) => (
    <Stack
      align="center"
      className="min-h-svh p-4 sm:p-6"
      gap="6"
      justify="center"
      render={<main />}
    >
      <Stack align="center" direction="row">
        <IconFrame
          className="bg-primary text-primary-foreground"
          shape="rounded"
          size="sm"
        >
          <brand.icon className="size-5" />
        </IconFrame>
        <Text weight="medium">{brand.name}</Text>
      </Stack>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle render={<h1 />}>{login4Labels.title}</CardTitle>
          <CardDescription>{login4Labels.description}</CardDescription>
        </CardHeader>
        <CardPanel render={<Stack gap="4" />}>
          <Grid className="min-w-0 sm:grid-cols-2" render={<fieldset />}>
            <legend className="sr-only">{login4Labels.providersGroup}</legend>
            {providers.map((provider) => (
              <Button
                aria-label={login4Labels.providerContinue(provider.label)}
                key={provider.id}
                variant="secondary"
              >
                {provider.icon}
                {provider.label}
              </Button>
            ))}
          </Grid>
          <Stack align="center" aria-hidden="true" direction="row" gap="3">
            <Separator className="flex-1" />
            <Text foreground="muted" size="xs">
              {login4Labels.providersSeparator}
            </Text>
            <Separator className="flex-1" />
          </Stack>
          <Form onFormSubmit={onFormSubmit}>
            <Field name="email">
              <FieldLabel>{login4Labels.email}</FieldLabel>
              <Input autoComplete="email" required type="email" />
              <FieldError />
            </Field>
            <Button type="submit">{login4Labels.submit}</Button>
          </Form>
        </CardPanel>
      </Card>
      <Button
        className="underline"
        render={<a href="/login" />}
        size="sm"
        variant="link"
      >
        {login4Labels.passwordLogin}
      </Button>
    </Stack>
  ),
})

/** For accounts with several ways to sign in: the person picks the method before filling anything. */
export const Login5 = meta.story({
  name: 'Login5',
  render: () => (
    <Stack
      align="center"
      className="min-h-svh p-4 sm:p-6"
      gap="6"
      justify="center"
      render={<main />}
    >
      <Stack align="center" direction="row">
        <IconFrame
          className="bg-primary text-primary-foreground"
          shape="rounded"
          size="sm"
        >
          <brand.icon className="size-5" />
        </IconFrame>
        <Text weight="medium">{brand.name}</Text>
      </Stack>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle render={<h1 />}>{login5Labels.title}</CardTitle>
          <CardDescription>{login5Labels.description}</CardDescription>
        </CardHeader>
        <CardPanel>
          <Stack className="min-w-0" render={<fieldset />}>
            <legend className="sr-only">{login5Labels.methodsGroup}</legend>
            {login5Methods.map(({ icon, id, label }) => (
              <Button key={id} variant="outline">
                {icon}
                {label}
              </Button>
            ))}
            <Button variant="outline">
              <EnvelopeSimpleIcon aria-hidden="true" />
              {login5Labels.emailMethod}
            </Button>
          </Stack>
        </CardPanel>
      </Card>
      <Stack align="center" direction="row" gap="1" wrap>
        <Text foreground="muted" size="sm">
          {login5Labels.noAccount}
        </Text>
        <Button
          className="underline"
          render={<a href="/signup" />}
          size="sm"
          variant="link"
        >
          {login5Labels.signup}
        </Button>
      </Stack>
    </Stack>
  ),
})

/** For signing in without a card, beside an image of the product that leaves on a small screen. */
export const Login6 = meta.story({
  name: 'Login6',
  render: function Render({ onFormSubmit }) {
    const [passwordVisible, setPasswordVisible] = useState(false)

    return (
      <Grid className="min-h-svh md:grid-cols-2" gap="0">
        <Stack className="p-6" gap="6" render={<main />}>
          <Stack align="center" direction="row">
            <IconFrame
              className="bg-primary text-primary-foreground"
              shape="rounded"
              size="sm"
            >
              <brand.icon className="size-5" />
            </IconFrame>
            <Text weight="medium">{brand.name}</Text>
          </Stack>
          <Stack
            className="mx-auto w-full max-w-sm flex-1"
            gap="6"
            justify="center"
          >
            <Stack gap="1">
              <Text
                family="heading"
                render={<h1 />}
                size="2xl"
                weight="semibold"
              >
                {login6Labels.title}
              </Text>
              <Text foreground="muted" render={<p />} size="sm">
                {login6Labels.description}
              </Text>
            </Stack>
            <Form onFormSubmit={onFormSubmit}>
              <Field name="email">
                <FieldLabel>{login6Labels.email}</FieldLabel>
                <Input autoComplete="username" required type="email" />
                <FieldError />
              </Field>
              <Field name="password">
                <Stack
                  align="center"
                  className="w-full"
                  direction="row"
                  justify="between"
                >
                  <FieldLabel>{login6Labels.password}</FieldLabel>
                  <Button
                    className="underline"
                    render={<a href="/forgot-password" />}
                    size="sm"
                    variant="link"
                  >
                    {login6Labels.forgotPassword}
                  </Button>
                </Stack>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="current-password"
                    required
                    type={passwordVisible ? 'text' : 'password'}
                  />
                  <InputGroupAddon align="inline-end">
                    <Button
                      aria-label={
                        passwordVisible
                          ? login6Labels.hidePassword
                          : login6Labels.showPassword
                      }
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      size="sm"
                      title={
                        passwordVisible
                          ? login6Labels.hidePassword
                          : login6Labels.showPassword
                      }
                      variant="ghost"
                    >
                      {passwordVisible ? (
                        <EyeSlashIcon aria-hidden="true" />
                      ) : (
                        <EyeIcon aria-hidden="true" />
                      )}
                    </Button>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError />
              </Field>
              <Button type="submit">{login6Labels.submit}</Button>
            </Form>
            <Stack gap="4">
              <Stack align="center" aria-hidden="true" direction="row" gap="3">
                <Separator className="flex-1" />
                <Text foreground="muted" size="xs">
                  {login6Labels.providersSeparator}
                </Text>
                <Separator className="flex-1" />
              </Stack>
              <Grid className="min-w-0" columns={2} render={<fieldset />}>
                <legend className="sr-only">
                  {login6Labels.providersGroup}
                </legend>
                {providers.map((provider) => (
                  <Button
                    aria-label={login6Labels.providerContinue(provider.label)}
                    key={provider.id}
                    variant="secondary"
                  >
                    {provider.icon}
                    {provider.label}
                  </Button>
                ))}
              </Grid>
            </Stack>
            <Stack align="center" direction="row" gap="1" wrap>
              <Text foreground="muted" size="sm">
                {login6Labels.noAccount}
              </Text>
              <Button
                className="underline"
                render={<a href="/signup" />}
                size="sm"
                variant="link"
              >
                {login6Labels.signup}
              </Button>
            </Stack>
          </Stack>
        </Stack>
        <aside
          aria-label={login6Labels.mediaLabel}
          className="hidden p-4 md:block"
        >
          <div className="h-full rounded-xl border bg-linear-to-br from-primary/80 via-primary/40 to-muted bg-clip-padding" />
        </aside>
      </Grid>
    )
  },
})

/** For a page that is also the door to the site: the card and, at the foot, the links to the public pages. */
export const Login7 = meta.story({
  name: 'Login7',
  render: function Render({ onFormSubmit }) {
    const [passwordVisible, setPasswordVisible] = useState(false)

    return (
      <Stack className="min-h-svh" gap="0">
        <Stack
          align="center"
          className="flex-1 p-4 sm:p-6"
          gap="6"
          justify="center"
          render={<main />}
        >
          <Stack align="center" direction="row">
            <IconFrame
              className="bg-primary text-primary-foreground"
              shape="rounded"
              size="sm"
            >
              <brand.icon className="size-5" />
            </IconFrame>
            <Text weight="medium">{brand.name}</Text>
          </Stack>
          <Card className="w-full max-w-sm">
            <CardHeader className="gap-1">
              <CardTitle render={<h1 />}>{login7Labels.title}</CardTitle>
              <CardDescription>{login7Labels.description}</CardDescription>
            </CardHeader>
            <CardPanel render={<Stack gap="4" />}>
              <Form onFormSubmit={onFormSubmit}>
                <Field name="email">
                  <FieldLabel>{login7Labels.email}</FieldLabel>
                  <Input autoComplete="username" required type="email" />
                  <FieldError />
                </Field>
                <Field name="password">
                  <Stack
                    align="center"
                    className="w-full"
                    direction="row"
                    justify="between"
                  >
                    <FieldLabel>{login7Labels.password}</FieldLabel>
                    <Button
                      className="underline"
                      render={<a href="/forgot-password" />}
                      size="sm"
                      variant="link"
                    >
                      {login7Labels.forgotPassword}
                    </Button>
                  </Stack>
                  <InputGroup>
                    <InputGroupInput
                      autoComplete="current-password"
                      required
                      type={passwordVisible ? 'text' : 'password'}
                    />
                    <InputGroupAddon align="inline-end">
                      <Button
                        aria-label={
                          passwordVisible
                            ? login7Labels.hidePassword
                            : login7Labels.showPassword
                        }
                        onClick={() => setPasswordVisible(!passwordVisible)}
                        size="sm"
                        title={
                          passwordVisible
                            ? login7Labels.hidePassword
                            : login7Labels.showPassword
                        }
                        variant="ghost"
                      >
                        {passwordVisible ? (
                          <EyeSlashIcon aria-hidden="true" />
                        ) : (
                          <EyeIcon aria-hidden="true" />
                        )}
                      </Button>
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldError />
                </Field>
                <Button type="submit">{login7Labels.submit}</Button>
              </Form>
              <Stack align="center" aria-hidden="true" direction="row" gap="3">
                <Separator className="flex-1" />
                <Text foreground="muted" size="xs">
                  {login7Labels.providersSeparator}
                </Text>
                <Separator className="flex-1" />
              </Stack>
              <Grid className="min-w-0 sm:grid-cols-2" render={<fieldset />}>
                <legend className="sr-only">
                  {login7Labels.providersGroup}
                </legend>
                {providers.map((provider) => (
                  <Button
                    aria-label={login7Labels.providerContinue(provider.label)}
                    key={provider.id}
                    variant="secondary"
                  >
                    {provider.icon}
                    {provider.label}
                  </Button>
                ))}
              </Grid>
            </CardPanel>
          </Card>
          <Stack align="center" direction="row" gap="1" wrap>
            <Text foreground="muted" size="sm">
              {login7Labels.noAccount}
            </Text>
            <Button
              className="underline"
              render={<a href="/signup" />}
              size="sm"
              variant="link"
            >
              {login7Labels.signup}
            </Button>
          </Stack>
        </Stack>
        <footer className="p-4 sm:p-6">
          <nav aria-label={login7Labels.footerLinksLabel}>
            <Stack
              align="center"
              direction="row"
              gap="4"
              justify="center"
              render={<ul />}
              wrap
            >
              {login7FooterLinks.map(({ href, label }) => (
                <li key={href}>
                  <Button render={<a href={href} />} size="sm" variant="link">
                    {label}
                  </Button>
                </li>
              ))}
            </Stack>
          </nav>
        </footer>
      </Stack>
    )
  },
})

/** For signing in with a link sent by e-mail, beside one sentence about the product. */
export const Login8 = meta.story({
  name: 'Login8',
  render: ({ onFormSubmit }) => (
    <Grid
      className="min-h-svh p-4 sm:p-6 md:grid-cols-2"
      gap="4"
      render={<main />}
    >
      <div className="hidden content-end rounded-xl border bg-muted bg-clip-padding p-10 md:block">
        <Text className="max-w-sm" render={<p />} size="xl" weight="medium">
          {login8Tagline}
        </Text>
      </div>
      <Stack className="mx-auto w-full max-w-sm" gap="6" justify="center">
        <Stack align="center" direction="row">
          <IconFrame
            className="bg-primary text-primary-foreground"
            shape="rounded"
            size="sm"
          >
            <brand.icon className="size-5" />
          </IconFrame>
          <Text weight="medium">{brand.name}</Text>
        </Stack>
        <Stack gap="1">
          <Text family="heading" render={<h1 />} size="2xl" weight="semibold">
            {login8Labels.title}
          </Text>
          <Text foreground="muted" render={<p />} size="sm">
            {login8Labels.description}
          </Text>
        </Stack>
        <Form onFormSubmit={onFormSubmit}>
          <Field name="email">
            <FieldLabel>{login8Labels.email}</FieldLabel>
            <Input autoComplete="email" required type="email" />
            <FieldDescription>{login8Labels.emailHint}</FieldDescription>
            <FieldError />
          </Field>
          <Button type="submit">
            {login8Labels.submit}
            <ArrowRightIcon aria-hidden="true" />
          </Button>
        </Form>
        <Stack gap="4">
          <Stack align="center" aria-hidden="true" direction="row" gap="3">
            <Separator className="flex-1" />
            <Text foreground="muted" size="xs">
              {login8Labels.providersSeparator}
            </Text>
            <Separator className="flex-1" />
          </Stack>
          <Grid className="min-w-0" render={<fieldset />}>
            <legend className="sr-only">{login8Labels.providersGroup}</legend>
            {providers.map((provider) => (
              <Button key={provider.id} variant="secondary">
                {provider.icon}
                {login8Labels.providerContinue(provider.label)}
              </Button>
            ))}
          </Grid>
        </Stack>
      </Stack>
    </Grid>
  ),
})

/** For signing in with a link sent by e-mail, beside a rating, what a customer says and who already uses the product. */
export const Login9 = meta.story({
  name: 'Login9',
  render: ({ onFormSubmit }) => (
    <Grid className="min-h-svh md:grid-cols-2" gap="0">
      <main className="content-center p-4 sm:p-6">
        <Stack className="mx-auto max-w-sm" gap="6">
          <Stack align="center" direction="row">
            <IconFrame
              className="bg-primary text-primary-foreground"
              shape="rounded"
              size="sm"
            >
              <brand.icon className="size-5" />
            </IconFrame>
            <Text weight="medium">{brand.name}</Text>
          </Stack>
          <Stack gap="1">
            <Text family="heading" render={<h1 />} size="2xl" weight="semibold">
              {login9Labels.title}
            </Text>
            <Text foreground="muted" render={<p />} size="sm">
              {login9Labels.description}
            </Text>
          </Stack>
          <Form onFormSubmit={onFormSubmit}>
            <Field name="email">
              <FieldLabel>{login9Labels.email}</FieldLabel>
              <Input autoComplete="email" required type="email" />
              <FieldDescription>{login9Labels.emailHint}</FieldDescription>
              <FieldError />
            </Field>
            <Button type="submit">
              {login9Labels.submit}
              <ArrowRightIcon aria-hidden="true" />
            </Button>
          </Form>
          <Stack gap="4">
            <Stack align="center" aria-hidden="true" direction="row" gap="3">
              <Separator className="flex-1" />
              <Text foreground="muted" size="xs">
                {login9Labels.providersSeparator}
              </Text>
              <Separator className="flex-1" />
            </Stack>
            <Grid className="min-w-0" render={<fieldset />}>
              <legend className="sr-only">{login9Labels.providersGroup}</legend>
              {providers.map((provider) => (
                <Button key={provider.id} variant="secondary">
                  {provider.icon}
                  {login9Labels.providerContinue(provider.label)}
                </Button>
              ))}
            </Grid>
          </Stack>
        </Stack>
      </main>
      <Stack
        className="hidden gap-10 bg-muted p-10 md:flex"
        gap="0"
        render={<aside aria-label={login9Labels.asideLabel} />}
      >
        <Stack className="my-auto max-w-lg" gap="6" render={<figure />}>
          <Stack
            aria-label={login9Labels.rating(login9Testimonial.rating)}
            direction="row"
            gap="1"
            role="img"
          >
            {Array.from({ length: login9Testimonial.rating }, (_, index) => (
              <StarIcon
                aria-hidden="true"
                className="size-5"
                key={index}
                weight="fill"
              />
            ))}
          </Stack>
          <Text render={<blockquote />} size="xl" weight="medium">
            {login9Testimonial.quote}
          </Text>
          <Stack align="center" direction="row" gap="3" render={<figcaption />}>
            <Avatar>
              <AvatarFallback>{login9Testimonial.initials}</AvatarFallback>
            </Avatar>
            <Stack gap="0">
              <Text size="sm" weight="medium">
                {login9Testimonial.name}
              </Text>
              <Text foreground="muted" size="sm">
                {login9Testimonial.role}
              </Text>
            </Stack>
          </Stack>
        </Stack>
        <Stack gap="4">
          <Text foreground="muted" render={<p />} size="sm">
            {login9Customers.title}
          </Text>
          <Stack align="center" direction="row" gap="6" wrap>
            {login9Customers.names.map((name) => (
              <Text foreground="muted" key={name} weight="semibold">
                {name}
              </Text>
            ))}
          </Stack>
        </Stack>
      </Stack>
    </Grid>
  ),
})

/** For signing in beside a presentation of the product, with testimonials the person goes through. */
export const Login10 = meta.story({
  name: 'Login10',
  render: function Render({ onFormSubmit }) {
    const [shownTestimonial, setShownTestimonial] = useState(0)
    const [passwordVisible, setPasswordVisible] = useState(false)

    return (
      <Grid className="min-h-svh lg:grid-cols-2" gap="0">
        <Stack
          className="hidden min-w-0 gap-10 bg-muted p-10 lg:flex"
          gap="0"
          render={<aside aria-label={login10Labels.asideLabel} />}
        >
          <Stack align="center" direction="row">
            <IconFrame
              className="bg-primary text-primary-foreground"
              shape="rounded"
              size="sm"
            >
              <brand.icon className="size-5" />
            </IconFrame>
            <Text weight="medium">{brand.name}</Text>
          </Stack>
          <Stack className="flex-1 gap-10" gap="0" justify="center">
            <Stack className="max-w-lg" gap="3">
              <Text
                family="heading"
                render={<h2 />}
                size="4xl"
                tracking="tight"
                weight="semibold"
              >
                {login10Labels.asideHeading}
              </Text>
              <Text foreground="muted" render={<p />} size="lg">
                {login10Labels.asideDescription}
              </Text>
            </Stack>
            <Stack
              gap="6"
              render={
                <section
                  aria-label={login10Labels.testimonials}
                  aria-roledescription="carousel"
                />
              }
            >
              <div className="overflow-hidden">
                <Stack
                  className="motion-safe:transition-transform motion-safe:duration-slow"
                  direction="row"
                  gap="4"
                  style={{
                    transform: `translateX(calc(12.5% - ${shownTestimonial} * (75% + 1rem)))`,
                  }}
                >
                  {login10Testimonials.map((testimonial, index) => (
                    <Stack
                      aria-hidden={index !== shownTestimonial}
                      className="w-3/4 shrink-0 rounded-xl bg-background p-6 shadow-(shadow:--card-shadow) aria-hidden:opacity-40 motion-safe:transition-opacity motion-safe:duration-slow"
                      gap="4"
                      inert={index !== shownTestimonial}
                      key={testimonial.name}
                      render={<figure />}
                    >
                      <Text render={<blockquote />}>{testimonial.quote}</Text>
                      <Stack
                        align="center"
                        direction="row"
                        gap="3"
                        render={<figcaption />}
                      >
                        <Avatar>
                          <AvatarFallback>
                            {testimonial.initials}
                          </AvatarFallback>
                        </Avatar>
                        <Stack gap="0">
                          <Text size="sm" weight="medium">
                            {testimonial.name}
                          </Text>
                          <Text foreground="muted" size="xs">
                            {testimonial.role}
                          </Text>
                        </Stack>
                      </Stack>
                    </Stack>
                  ))}
                </Stack>
              </div>
              <Stack direction="row" gap="1" justify="center">
                {login10Testimonials.map((testimonial, index) => (
                  <button
                    aria-label={login10Labels.showTestimonial(testimonial.name)}
                    aria-pressed={index === shownTestimonial}
                    className="group flex size-6 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    key={testimonial.name}
                    onClick={() => setShownTestimonial(index)}
                    type="button"
                  >
                    <span className="size-2 rounded-full bg-foreground/25 group-aria-pressed:bg-foreground" />
                  </button>
                ))}
              </Stack>
            </Stack>
            <Stack align="center">
              <Stack
                aria-label={login10Proof.rating}
                className="gap-0.5 text-warning"
                direction="row"
                gap="0"
                role="img"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon aria-hidden="true" key={star} weight="fill" />
                ))}
              </Stack>
              <Text foreground="muted" render={<p />} size="sm">
                {login10Proof.text}
              </Text>
            </Stack>
          </Stack>
        </Stack>
        <Stack className="min-w-0" gap="0">
          <main className="flex-1 content-center p-4 sm:p-6">
            <Stack className="mx-auto max-w-sm" gap="6">
              <Stack align="center" direction="row" className="lg:hidden">
                <IconFrame
                  className="bg-primary text-primary-foreground"
                  shape="rounded"
                  size="sm"
                >
                  <brand.icon className="size-5" />
                </IconFrame>
                <Text weight="medium">{brand.name}</Text>
              </Stack>
              <Stack gap="1">
                <Text
                  family="heading"
                  render={<h1 />}
                  size="2xl"
                  weight="semibold"
                >
                  {login10Labels.title}
                </Text>
                <Text foreground="muted" render={<p />} size="sm">
                  {login10Labels.description}
                </Text>
              </Stack>
              <Form onFormSubmit={onFormSubmit}>
                <Field name="email">
                  <FieldLabel>{login10Labels.email}</FieldLabel>
                  <Input autoComplete="username" required type="email" />
                  <FieldError />
                </Field>
                <Field name="password">
                  <Stack
                    align="center"
                    className="w-full"
                    direction="row"
                    justify="between"
                  >
                    <FieldLabel>{login10Labels.password}</FieldLabel>
                    <Button
                      className="underline"
                      render={<a href="/forgot-password" />}
                      size="sm"
                      variant="link"
                    >
                      {login10Labels.forgotPassword}
                    </Button>
                  </Stack>
                  <InputGroup>
                    <InputGroupInput
                      autoComplete="current-password"
                      required
                      type={passwordVisible ? 'text' : 'password'}
                    />
                    <InputGroupAddon align="inline-end">
                      <Button
                        aria-label={
                          passwordVisible
                            ? login10Labels.hidePassword
                            : login10Labels.showPassword
                        }
                        onClick={() => setPasswordVisible(!passwordVisible)}
                        size="sm"
                        title={
                          passwordVisible
                            ? login10Labels.hidePassword
                            : login10Labels.showPassword
                        }
                        variant="ghost"
                      >
                        {passwordVisible ? (
                          <EyeSlashIcon aria-hidden="true" />
                        ) : (
                          <EyeIcon aria-hidden="true" />
                        )}
                      </Button>
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldError />
                </Field>
                <Button type="submit">{login10Labels.submit}</Button>
              </Form>
              <Stack gap="4">
                <Stack
                  align="center"
                  aria-hidden="true"
                  direction="row"
                  gap="3"
                >
                  <Separator className="flex-1" />
                  <Text foreground="muted" size="xs">
                    {login10Labels.providersSeparator}
                  </Text>
                  <Separator className="flex-1" />
                </Stack>
                <Grid className="min-w-0" columns={3} render={<fieldset />}>
                  <legend className="sr-only">
                    {login10Labels.providersGroup}
                  </legend>
                  {login10Providers.map((provider) => (
                    <Button
                      aria-label={login10Labels.providerContinue(
                        provider.label,
                      )}
                      className="min-w-0"
                      key={provider.id}
                      variant="secondary"
                    >
                      {provider.icon}
                      <span className="truncate">{provider.label}</span>
                    </Button>
                  ))}
                </Grid>
              </Stack>
              <Stack
                align="center"
                direction="row"
                gap="1"
                justify="center"
                wrap
              >
                <Text foreground="muted" size="sm">
                  {login10Labels.noAccount}
                </Text>
                <Button
                  className="underline"
                  render={<a href="/signup" />}
                  size="sm"
                  variant="link"
                >
                  {login10Labels.signup}
                </Button>
              </Stack>
            </Stack>
          </main>
          <Stack
            align="center"
            className="gap-x-4 gap-y-1 px-4 pb-4 sm:px-6"
            direction="row"
            gap="0"
            justify="end"
            render={<footer />}
            wrap
          >
            <nav aria-label={login10Labels.footerLinks}>
              <Stack
                align="center"
                className="gap-x-4"
                direction="row"
                gap="0"
                render={<ul />}
                wrap
              >
                {login10Footer.links.map(({ href, label }) => (
                  <li key={href}>
                    <Button render={<a href={href} />} size="sm" variant="link">
                      {label}
                    </Button>
                  </li>
                ))}
              </Stack>
            </nav>
            <Text foreground="muted" render={<p />} size="xs">
              {login10Footer.copyright}
            </Text>
          </Stack>
        </Stack>
      </Grid>
    )
  },
})
