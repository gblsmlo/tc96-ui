import {
  ArrowRightIcon,
  CheckIcon,
  CircleIcon,
  EyeIcon,
  EyeSlashIcon,
} from '@phosphor-icons/react'
import {
  signup1Labels,
  signup2Labels,
  signup3Labels,
  signup6Labels,
} from '@tc96/locales/pt-BR/blocks/auth/signup'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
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
  passwordMinLength,
  passwordRequirements,
} from '../fixtures/password-requirements.ts'
import { signup3Customers, signup3Offer } from './fixtures/signup.ts'

/** Pages where a person creates an account: with a password that shows what it still needs, or with another service. */
const meta = preview.meta({
  args: { onFormSubmit: fn() },
  component: Form,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Auth/Signup',
})

/** For creating an account with a password or another service, with the terms the person accepts. */
export const Signup1 = meta.story({
  name: 'Signup1',
  render: function Render({ onFormSubmit }) {
    const [password, setPassword] = useState('')
    const [announcement, setAnnouncement] = useState('')
    const [passwordVisible, setPasswordVisible] = useState(false)
    const [confirmationVisible, setConfirmationVisible] = useState(false)
    const [errors, setErrors] = useState<{ confirmPassword: string }>()

    function changePassword(value: string) {
      const changed = passwordRequirements.filter(
        ({ pattern }) => pattern.test(value) !== pattern.test(password),
      )
      if (changed.length > 0)
        setAnnouncement(
          changed
            .map(
              ({ label, pattern }) =>
                `${label}: ${pattern.test(value) ? signup1Labels.suggestionMet : signup1Labels.suggestionMissing}`,
            )
            .join('. '),
        )
      setPassword(value)
      setErrors(undefined)
    }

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
            <CardTitle render={<h1 />}>{signup1Labels.title}</CardTitle>
            <CardDescription>{signup1Labels.description}</CardDescription>
          </CardHeader>
          <CardPanel render={<Stack gap="4" />}>
            <Grid className="min-w-0 sm:grid-cols-2" render={<fieldset />}>
              <legend className="sr-only">
                {signup1Labels.providersGroup}
              </legend>
              {providers.map((provider) => (
                <Button
                  aria-label={signup1Labels.providerContinue(provider.label)}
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
                {signup1Labels.providersSeparator}
              </Text>
              <Separator className="flex-1" />
            </Stack>
            <Form
              errors={errors}
              onFormSubmit={(values, details) => {
                if (values.password !== values.confirmPassword) {
                  setErrors({ confirmPassword: signup1Labels.passwordMismatch })
                  return
                }
                onFormSubmit?.(values, details)
              }}
            >
              <Field name="name">
                <FieldLabel>{signup1Labels.name}</FieldLabel>
                <Input autoComplete="name" required />
                <FieldError />
              </Field>
              <Field name="email">
                <FieldLabel>{signup1Labels.email}</FieldLabel>
                <Input autoComplete="email" required type="email" />
                <FieldError />
              </Field>
              <Field name="password">
                <FieldLabel>{signup1Labels.password}</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="new-password"
                    minLength={passwordMinLength}
                    onValueChange={changePassword}
                    required
                    type={passwordVisible ? 'text' : 'password'}
                  />
                  <InputGroupAddon align="inline-end">
                    <Button
                      aria-label={
                        passwordVisible
                          ? signup1Labels.hidePassword
                          : signup1Labels.showPassword
                      }
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      size="sm"
                      title={
                        passwordVisible
                          ? signup1Labels.hidePassword
                          : signup1Labels.showPassword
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
                <FieldDescription
                  render={
                    <Stack
                      className="gap-x-3 gap-y-1 whitespace-nowrap"
                      direction="row"
                      gap="0"
                      render={<ul />}
                      wrap
                    />
                  }
                >
                  {passwordRequirements.map(({ id, label, pattern }) => {
                    const met = pattern.test(password)
                    return (
                      <Stack
                        align="center"
                        className="transition-colors data-met:font-medium data-met:text-success-foreground"
                        data-met={met ? '' : undefined}
                        direction="row"
                        gap="1"
                        key={id}
                        render={<li />}
                      >
                        {met ? (
                          <CheckIcon aria-hidden="true" className="size-3" />
                        ) : (
                          <CircleIcon aria-hidden="true" className="size-3" />
                        )}
                        {label}
                        <span className="sr-only">{` ${met ? signup1Labels.suggestionMet : signup1Labels.suggestionMissing}`}</span>
                      </Stack>
                    )
                  })}
                </FieldDescription>
                <div aria-live="polite" className="sr-only">
                  {announcement}
                </div>
              </Field>
              <Field name="confirmPassword">
                <FieldLabel>{signup1Labels.confirmPassword}</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="new-password"
                    required
                    type={confirmationVisible ? 'text' : 'password'}
                  />
                  <InputGroupAddon align="inline-end">
                    <Button
                      aria-label={
                        confirmationVisible
                          ? signup1Labels.hidePassword
                          : signup1Labels.showPassword
                      }
                      onClick={() =>
                        setConfirmationVisible(!confirmationVisible)
                      }
                      size="sm"
                      title={
                        confirmationVisible
                          ? signup1Labels.hidePassword
                          : signup1Labels.showPassword
                      }
                      variant="ghost"
                    >
                      {confirmationVisible ? (
                        <EyeSlashIcon aria-hidden="true" />
                      ) : (
                        <EyeIcon aria-hidden="true" />
                      )}
                    </Button>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError />
              </Field>
              <Button type="submit">{signup1Labels.submit}</Button>
            </Form>
          </CardPanel>
        </Card>
        <Stack align="center" direction="row" gap="1" wrap>
          <Text foreground="muted" size="sm">
            {signup1Labels.hasAccount}
          </Text>
          <Button
            className="underline"
            render={<a href="/login" />}
            size="sm"
            variant="link"
          >
            {signup1Labels.login}
          </Button>
        </Stack>
        <Stack
          align="center"
          className="gap-x-1 w-full max-w-sm"
          direction="row"
          gap="0"
          justify="center"
          render={<p />}
          wrap
        >
          <Text foreground="muted" size="xs">
            {signup1Labels.termsLead}
          </Text>
          <Button
            className="underline"
            render={<a href="/terms" />}
            size="sm"
            variant="link"
          >
            {signup1Labels.terms}
          </Button>
          <Text foreground="muted" size="xs">
            {signup1Labels.termsAnd}
          </Text>
          <Button
            className="underline"
            render={<a href="/privacy" />}
            size="sm"
            variant="link"
          >
            {signup1Labels.privacy}
          </Button>
        </Stack>
      </Stack>
    )
  },
})

/** For an account created from an invitation or by the team itself: only the fields. */
export const Signup2 = meta.story({
  name: 'Signup2',
  render: function Render({ onFormSubmit }) {
    const [password, setPassword] = useState('')
    const [announcement, setAnnouncement] = useState('')
    const [passwordVisible, setPasswordVisible] = useState(false)
    const [confirmationVisible, setConfirmationVisible] = useState(false)
    const [errors, setErrors] = useState<{ confirmPassword: string }>()

    function changePassword(value: string) {
      const changed = passwordRequirements.filter(
        ({ pattern }) => pattern.test(value) !== pattern.test(password),
      )
      if (changed.length > 0)
        setAnnouncement(
          changed
            .map(
              ({ label, pattern }) =>
                `${label}: ${pattern.test(value) ? signup2Labels.suggestionMet : signup2Labels.suggestionMissing}`,
            )
            .join('. '),
        )
      setPassword(value)
      setErrors(undefined)
    }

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
            <CardTitle render={<h1 />}>{signup2Labels.title}</CardTitle>
            <CardDescription>{signup2Labels.description}</CardDescription>
          </CardHeader>
          <CardPanel>
            <Form
              errors={errors}
              onFormSubmit={(values, details) => {
                if (values.password !== values.confirmPassword) {
                  setErrors({ confirmPassword: signup2Labels.passwordMismatch })
                  return
                }
                onFormSubmit?.(values, details)
              }}
            >
              <Field name="name">
                <FieldLabel>{signup2Labels.name}</FieldLabel>
                <Input autoComplete="name" required />
                <FieldError />
              </Field>
              <Field name="email">
                <FieldLabel>{signup2Labels.email}</FieldLabel>
                <Input autoComplete="email" required type="email" />
                <FieldError />
              </Field>
              <Field name="password">
                <FieldLabel>{signup2Labels.password}</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="new-password"
                    minLength={passwordMinLength}
                    onValueChange={changePassword}
                    required
                    type={passwordVisible ? 'text' : 'password'}
                  />
                  <InputGroupAddon align="inline-end">
                    <Button
                      aria-label={
                        passwordVisible
                          ? signup2Labels.hidePassword
                          : signup2Labels.showPassword
                      }
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      size="sm"
                      title={
                        passwordVisible
                          ? signup2Labels.hidePassword
                          : signup2Labels.showPassword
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
                <FieldDescription
                  render={
                    <Stack
                      className="gap-x-3 gap-y-1 whitespace-nowrap"
                      direction="row"
                      gap="0"
                      render={<ul />}
                      wrap
                    />
                  }
                >
                  {passwordRequirements.map(({ id, label, pattern }) => {
                    const met = pattern.test(password)
                    return (
                      <Stack
                        align="center"
                        className="transition-colors data-met:font-medium data-met:text-success-foreground"
                        data-met={met ? '' : undefined}
                        direction="row"
                        gap="1"
                        key={id}
                        render={<li />}
                      >
                        {met ? (
                          <CheckIcon aria-hidden="true" className="size-3" />
                        ) : (
                          <CircleIcon aria-hidden="true" className="size-3" />
                        )}
                        {label}
                        <span className="sr-only">{` ${met ? signup2Labels.suggestionMet : signup2Labels.suggestionMissing}`}</span>
                      </Stack>
                    )
                  })}
                </FieldDescription>
                <div aria-live="polite" className="sr-only">
                  {announcement}
                </div>
              </Field>
              <Field name="confirmPassword">
                <FieldLabel>{signup2Labels.confirmPassword}</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="new-password"
                    required
                    type={confirmationVisible ? 'text' : 'password'}
                  />
                  <InputGroupAddon align="inline-end">
                    <Button
                      aria-label={
                        confirmationVisible
                          ? signup2Labels.hidePassword
                          : signup2Labels.showPassword
                      }
                      onClick={() =>
                        setConfirmationVisible(!confirmationVisible)
                      }
                      size="sm"
                      title={
                        confirmationVisible
                          ? signup2Labels.hidePassword
                          : signup2Labels.showPassword
                      }
                      variant="ghost"
                    >
                      {confirmationVisible ? (
                        <EyeSlashIcon aria-hidden="true" />
                      ) : (
                        <EyeIcon aria-hidden="true" />
                      )}
                    </Button>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError />
              </Field>
              <Button type="submit">{signup2Labels.submit}</Button>
            </Form>
          </CardPanel>
        </Card>
      </Stack>
    )
  },
})

/** For a trial that starts on a landing page: the offer beside a short form and, below, who already uses the product. */
export const Signup3 = meta.story({
  name: 'Signup3',
  render: function Render({ onFormSubmit }) {
    const [passwordVisible, setPasswordVisible] = useState(false)

    return (
      <Stack className="min-h-svh" gap="0">
        <Stack
          align="center"
          className="px-4 py-4 sm:px-6 lg:px-10"
          direction="row"
          gap="4"
          justify="between"
          render={<header />}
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
          <Stack align="center" direction="row" gap="1" wrap>
            <Text foreground="muted" size="sm">
              {signup3Labels.hasAccount}
            </Text>
            <Button
              className="underline"
              render={<a href="/login" />}
              size="sm"
              variant="link"
            >
              {signup3Labels.login}
            </Button>
          </Stack>
        </Stack>
        <Stack
          className="flex-1 gap-12 px-4 py-8 sm:px-6 lg:px-10"
          gap="0"
          justify="center"
          render={<main />}
        >
          <Grid
            className="mx-auto w-full max-w-6xl items-center gap-10 lg:grid-cols-2"
            gap="0"
          >
            <Stack align="start" className="gap-5" gap="0">
              <Badge variant="outline">{signup3Offer.badge}</Badge>
              <Text
                className="sm:text-5xl"
                family="heading"
                render={<h1 />}
                size="4xl"
                tracking="tight"
                weight="semibold"
              >
                {signup3Offer.lead}{' '}
                <span className="text-primary">{signup3Offer.highlight}</span>
              </Text>
              <Text
                className="max-w-lg"
                foreground="muted"
                render={<p />}
                size="lg"
              >
                {signup3Labels.pitch}
              </Text>
            </Stack>
            <Card className="w-full max-w-md lg:justify-self-end">
              <CardHeader className="gap-1">
                <CardTitle render={<h2 />}>{signup3Labels.title}</CardTitle>
                <CardDescription>{signup3Labels.description}</CardDescription>
              </CardHeader>
              <CardPanel render={<Stack gap="4" />}>
                <Grid className="min-w-0" render={<fieldset />}>
                  <legend className="sr-only">
                    {signup3Labels.providersGroup}
                  </legend>
                  {providers.map((provider) => (
                    <Button key={provider.id} variant="secondary">
                      {provider.icon}
                      {signup3Labels.providerContinue(provider.label)}
                    </Button>
                  ))}
                </Grid>
                <Stack
                  align="center"
                  aria-hidden="true"
                  direction="row"
                  gap="3"
                >
                  <Separator className="flex-1" />
                  <Text foreground="muted" size="xs">
                    {signup3Labels.providersSeparator}
                  </Text>
                  <Separator className="flex-1" />
                </Stack>
                <Form onFormSubmit={onFormSubmit}>
                  <Field name="email">
                    <FieldLabel>{signup3Labels.email}</FieldLabel>
                    <Input autoComplete="email" required type="email" />
                    <FieldError />
                  </Field>
                  <Field name="password">
                    <FieldLabel>{signup3Labels.password}</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        autoComplete="new-password"
                        minLength={passwordMinLength}
                        placeholder={signup3Labels.passwordPlaceholder}
                        required
                        type={passwordVisible ? 'text' : 'password'}
                      />
                      <InputGroupAddon align="inline-end">
                        <Button
                          aria-label={
                            passwordVisible
                              ? signup3Labels.hidePassword
                              : signup3Labels.showPassword
                          }
                          onClick={() => setPasswordVisible(!passwordVisible)}
                          size="sm"
                          title={
                            passwordVisible
                              ? signup3Labels.hidePassword
                              : signup3Labels.showPassword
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
                  <Button type="submit">
                    {signup3Labels.submit}
                    <ArrowRightIcon aria-hidden="true" />
                  </Button>
                </Form>
                <Stack
                  align="center"
                  className="gap-x-1"
                  direction="row"
                  gap="0"
                  render={<p />}
                  wrap
                >
                  <Text foreground="muted" size="xs">
                    {signup3Labels.termsLead}
                  </Text>
                  <Button
                    className="underline"
                    render={<a href="/terms" />}
                    size="sm"
                    variant="link"
                  >
                    {signup3Labels.terms}
                  </Button>
                  <Text foreground="muted" size="xs">
                    {signup3Labels.termsAnd}
                  </Text>
                  <Button
                    className="underline"
                    render={<a href="/privacy" />}
                    size="sm"
                    variant="link"
                  >
                    {signup3Labels.privacy}
                  </Button>
                </Stack>
              </CardPanel>
            </Card>
          </Grid>
          <Stack
            align="center"
            gap="4"
            render={<section aria-label={signup3Customers.title} />}
          >
            <Text foreground="muted" render={<p />} size="sm">
              {signup3Customers.title}
            </Text>
            <Stack
              align="center"
              className="gap-x-10 gap-y-4"
              direction="row"
              gap="0"
              justify="center"
              wrap
            >
              {signup3Customers.names.map((name) => (
                <Text foreground="muted" key={name} size="lg" weight="semibold">
                  {name}
                </Text>
              ))}
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    )
  },
})

/** For creating an account without a card, beside an image of the product that leaves on a small screen. */
export const Signup6 = meta.story({
  name: 'Signup6',
  render: function Render({ onFormSubmit }) {
    const [password, setPassword] = useState('')
    const [announcement, setAnnouncement] = useState('')
    const [passwordVisible, setPasswordVisible] = useState(false)
    const [confirmationVisible, setConfirmationVisible] = useState(false)
    const [errors, setErrors] = useState<{ confirmPassword: string }>()

    function changePassword(value: string) {
      const changed = passwordRequirements.filter(
        ({ pattern }) => pattern.test(value) !== pattern.test(password),
      )
      if (changed.length > 0)
        setAnnouncement(
          changed
            .map(
              ({ label, pattern }) =>
                `${label}: ${pattern.test(value) ? signup6Labels.suggestionMet : signup6Labels.suggestionMissing}`,
            )
            .join('. '),
        )
      setPassword(value)
      setErrors(undefined)
    }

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
                {signup6Labels.title}
              </Text>
              <Text foreground="muted" render={<p />} size="sm">
                {signup6Labels.description}
              </Text>
            </Stack>
            <Form
              errors={errors}
              onFormSubmit={(values, details) => {
                if (values.password !== values.confirmPassword) {
                  setErrors({ confirmPassword: signup6Labels.passwordMismatch })
                  return
                }
                onFormSubmit?.(values, details)
              }}
            >
              <Field name="name">
                <FieldLabel>{signup6Labels.name}</FieldLabel>
                <Input autoComplete="name" required />
                <FieldError />
              </Field>
              <Field name="email">
                <FieldLabel>{signup6Labels.email}</FieldLabel>
                <Input autoComplete="email" required type="email" />
                <FieldError />
              </Field>
              <Field name="password">
                <FieldLabel>{signup6Labels.password}</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="new-password"
                    minLength={passwordMinLength}
                    onValueChange={changePassword}
                    required
                    type={passwordVisible ? 'text' : 'password'}
                  />
                  <InputGroupAddon align="inline-end">
                    <Button
                      aria-label={
                        passwordVisible
                          ? signup6Labels.hidePassword
                          : signup6Labels.showPassword
                      }
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      size="sm"
                      title={
                        passwordVisible
                          ? signup6Labels.hidePassword
                          : signup6Labels.showPassword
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
                <FieldDescription
                  render={
                    <Stack
                      className="gap-x-3 gap-y-1 whitespace-nowrap"
                      direction="row"
                      gap="0"
                      render={<ul />}
                      wrap
                    />
                  }
                >
                  {passwordRequirements.map(({ id, label, pattern }) => {
                    const met = pattern.test(password)
                    return (
                      <Stack
                        align="center"
                        className="transition-colors data-met:font-medium data-met:text-success-foreground"
                        data-met={met ? '' : undefined}
                        direction="row"
                        gap="1"
                        key={id}
                        render={<li />}
                      >
                        {met ? (
                          <CheckIcon aria-hidden="true" className="size-3" />
                        ) : (
                          <CircleIcon aria-hidden="true" className="size-3" />
                        )}
                        {label}
                        <span className="sr-only">{` ${met ? signup6Labels.suggestionMet : signup6Labels.suggestionMissing}`}</span>
                      </Stack>
                    )
                  })}
                </FieldDescription>
                <div aria-live="polite" className="sr-only">
                  {announcement}
                </div>
              </Field>
              <Field name="confirmPassword">
                <FieldLabel>{signup6Labels.confirmPassword}</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    autoComplete="new-password"
                    required
                    type={confirmationVisible ? 'text' : 'password'}
                  />
                  <InputGroupAddon align="inline-end">
                    <Button
                      aria-label={
                        confirmationVisible
                          ? signup6Labels.hidePassword
                          : signup6Labels.showPassword
                      }
                      onClick={() =>
                        setConfirmationVisible(!confirmationVisible)
                      }
                      size="sm"
                      title={
                        confirmationVisible
                          ? signup6Labels.hidePassword
                          : signup6Labels.showPassword
                      }
                      variant="ghost"
                    >
                      {confirmationVisible ? (
                        <EyeSlashIcon aria-hidden="true" />
                      ) : (
                        <EyeIcon aria-hidden="true" />
                      )}
                    </Button>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError />
              </Field>
              <Button type="submit">{signup6Labels.submit}</Button>
            </Form>
            <Stack gap="4">
              <Stack align="center" aria-hidden="true" direction="row" gap="3">
                <Separator className="flex-1" />
                <Text foreground="muted" size="xs">
                  {signup6Labels.providersSeparator}
                </Text>
                <Separator className="flex-1" />
              </Stack>
              <Grid className="min-w-0" columns={2} render={<fieldset />}>
                <legend className="sr-only">
                  {signup6Labels.providersGroup}
                </legend>
                {providers.map((provider) => (
                  <Button
                    aria-label={signup6Labels.providerContinue(provider.label)}
                    key={provider.id}
                    variant="secondary"
                  >
                    {provider.icon}
                    {provider.label}
                  </Button>
                ))}
              </Grid>
            </Stack>
            <Stack>
              <Stack align="center" direction="row" gap="1" wrap>
                <Text foreground="muted" size="sm">
                  {signup6Labels.hasAccount}
                </Text>
                <Button
                  className="underline"
                  render={<a href="/login" />}
                  size="sm"
                  variant="link"
                >
                  {signup6Labels.login}
                </Button>
              </Stack>
              <Stack
                align="center"
                className="gap-x-1"
                direction="row"
                gap="0"
                render={<p />}
                wrap
              >
                <Text foreground="muted" size="xs">
                  {signup6Labels.termsLead}
                </Text>
                <Button
                  className="underline"
                  render={<a href="/terms" />}
                  size="sm"
                  variant="link"
                >
                  {signup6Labels.terms}
                </Button>
                <Text foreground="muted" size="xs">
                  {signup6Labels.termsAnd}
                </Text>
                <Button
                  className="underline"
                  render={<a href="/privacy" />}
                  size="sm"
                  variant="link"
                >
                  {signup6Labels.privacy}
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
        <aside
          aria-label={signup6Labels.mediaLabel}
          className="hidden p-4 md:block"
        >
          <div className="h-full rounded-xl border bg-linear-to-br from-primary/80 via-primary/40 to-muted bg-clip-padding" />
        </aside>
      </Grid>
    )
  },
})
