import {
  CheckIcon,
  CircleIcon,
  EyeIcon,
  EyeSlashIcon,
} from '@phosphor-icons/react'
import {
  resetPassword1Labels,
  resetPassword2Labels,
  resetPassword6Labels,
} from '@tc96/locales/pt-BR/blocks/auth/reset-password'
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/primitives/input-group'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { brand } from '../fixtures/auth.tsx'
import {
  passwordMinLength,
  passwordRequirements,
} from '../fixtures/password-requirements.ts'
import { resetLinkTimeLeft } from './fixtures/reset-password.ts'

/** Pages where a person who opened the link writes the new password, twice, and sees what it still needs. */
const meta = preview.meta({
  args: { onFormSubmit: fn() },
  component: Form,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Auth/Reset Password',
})

/** For writing the new password on a page with a single card, with the way back to sign in. */
export const ResetPassword1 = meta.story({
  name: 'ResetPassword1',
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
                `${label}: ${pattern.test(value) ? resetPassword1Labels.suggestionMet : resetPassword1Labels.suggestionMissing}`,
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
            <CardTitle render={<h1 />}>{resetPassword1Labels.title}</CardTitle>
            <CardDescription>
              {resetPassword1Labels.description}
            </CardDescription>
          </CardHeader>
          <CardPanel>
            <Form
              errors={errors}
              onFormSubmit={(values, details) => {
                if (values.password !== values.confirmPassword) {
                  setErrors({
                    confirmPassword: resetPassword1Labels.passwordMismatch,
                  })
                  return
                }
                onFormSubmit?.(values, details)
              }}
            >
              <Field name="password">
                <FieldLabel>{resetPassword1Labels.newPassword}</FieldLabel>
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
                          ? resetPassword1Labels.hidePassword
                          : resetPassword1Labels.showPassword
                      }
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      size="sm"
                      title={
                        passwordVisible
                          ? resetPassword1Labels.hidePassword
                          : resetPassword1Labels.showPassword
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
                        <span className="sr-only">{` ${met ? resetPassword1Labels.suggestionMet : resetPassword1Labels.suggestionMissing}`}</span>
                      </Stack>
                    )
                  })}
                </FieldDescription>
                <div aria-live="polite" className="sr-only">
                  {announcement}
                </div>
              </Field>
              <Field name="confirmPassword">
                <FieldLabel>{resetPassword1Labels.confirmPassword}</FieldLabel>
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
                          ? resetPassword1Labels.hidePassword
                          : resetPassword1Labels.showPassword
                      }
                      onClick={() =>
                        setConfirmationVisible(!confirmationVisible)
                      }
                      size="sm"
                      title={
                        confirmationVisible
                          ? resetPassword1Labels.hidePassword
                          : resetPassword1Labels.showPassword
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
              <Button type="submit">{resetPassword1Labels.submit}</Button>
            </Form>
          </CardPanel>
        </Card>
        <Button
          className="underline"
          render={<a href="/login" />}
          size="sm"
          variant="link"
        >
          {resetPassword1Labels.backToLogin}
        </Button>
      </Stack>
    )
  },
})

/** For a link that expires soon: the time left is above the form. */
export const ResetPassword2 = meta.story({
  name: 'ResetPassword2',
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
                `${label}: ${pattern.test(value) ? resetPassword2Labels.suggestionMet : resetPassword2Labels.suggestionMissing}`,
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
            <CardTitle render={<h1 />}>{resetPassword2Labels.title}</CardTitle>
            <CardDescription>
              {resetPassword2Labels.description}
            </CardDescription>
          </CardHeader>
          <CardPanel render={<Stack gap="4" />}>
            <Text
              className="tabular-nums"
              foreground="muted"
              render={<p />}
              size="sm"
            >
              {resetPassword2Labels.linkExpiresIn(resetLinkTimeLeft)}
            </Text>
            <Form
              errors={errors}
              onFormSubmit={(values, details) => {
                if (values.password !== values.confirmPassword) {
                  setErrors({
                    confirmPassword: resetPassword2Labels.passwordMismatch,
                  })
                  return
                }
                onFormSubmit?.(values, details)
              }}
            >
              <Field name="password">
                <FieldLabel>{resetPassword2Labels.newPassword}</FieldLabel>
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
                          ? resetPassword2Labels.hidePassword
                          : resetPassword2Labels.showPassword
                      }
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      size="sm"
                      title={
                        passwordVisible
                          ? resetPassword2Labels.hidePassword
                          : resetPassword2Labels.showPassword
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
                        <span className="sr-only">{` ${met ? resetPassword2Labels.suggestionMet : resetPassword2Labels.suggestionMissing}`}</span>
                      </Stack>
                    )
                  })}
                </FieldDescription>
                <div aria-live="polite" className="sr-only">
                  {announcement}
                </div>
              </Field>
              <Field name="confirmPassword">
                <FieldLabel>{resetPassword2Labels.confirmPassword}</FieldLabel>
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
                          ? resetPassword2Labels.hidePassword
                          : resetPassword2Labels.showPassword
                      }
                      onClick={() =>
                        setConfirmationVisible(!confirmationVisible)
                      }
                      size="sm"
                      title={
                        confirmationVisible
                          ? resetPassword2Labels.hidePassword
                          : resetPassword2Labels.showPassword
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
              <Button type="submit">{resetPassword2Labels.submit}</Button>
            </Form>
          </CardPanel>
        </Card>
        <Button
          className="underline"
          render={<a href="/login" />}
          size="sm"
          variant="link"
        >
          {resetPassword2Labels.backToLogin}
        </Button>
      </Stack>
    )
  },
})

/** For writing the new password without a card, beside an image of the product that leaves on a small screen. */
export const ResetPassword6 = meta.story({
  name: 'ResetPassword6',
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
                `${label}: ${pattern.test(value) ? resetPassword6Labels.suggestionMet : resetPassword6Labels.suggestionMissing}`,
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
                {resetPassword6Labels.title}
              </Text>
              <Text foreground="muted" render={<p />} size="sm">
                {resetPassword6Labels.description}
              </Text>
            </Stack>
            <Form
              errors={errors}
              onFormSubmit={(values, details) => {
                if (values.password !== values.confirmPassword) {
                  setErrors({
                    confirmPassword: resetPassword6Labels.passwordMismatch,
                  })
                  return
                }
                onFormSubmit?.(values, details)
              }}
            >
              <Field name="password">
                <FieldLabel>{resetPassword6Labels.newPassword}</FieldLabel>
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
                          ? resetPassword6Labels.hidePassword
                          : resetPassword6Labels.showPassword
                      }
                      onClick={() => setPasswordVisible(!passwordVisible)}
                      size="sm"
                      title={
                        passwordVisible
                          ? resetPassword6Labels.hidePassword
                          : resetPassword6Labels.showPassword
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
                        <span className="sr-only">{` ${met ? resetPassword6Labels.suggestionMet : resetPassword6Labels.suggestionMissing}`}</span>
                      </Stack>
                    )
                  })}
                </FieldDescription>
                <div aria-live="polite" className="sr-only">
                  {announcement}
                </div>
              </Field>
              <Field name="confirmPassword">
                <FieldLabel>{resetPassword6Labels.confirmPassword}</FieldLabel>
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
                          ? resetPassword6Labels.hidePassword
                          : resetPassword6Labels.showPassword
                      }
                      onClick={() =>
                        setConfirmationVisible(!confirmationVisible)
                      }
                      size="sm"
                      title={
                        confirmationVisible
                          ? resetPassword6Labels.hidePassword
                          : resetPassword6Labels.showPassword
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
              <Button type="submit">{resetPassword6Labels.submit}</Button>
            </Form>
            <Button
              className="self-start underline"
              render={<a href="/login" />}
              size="sm"
              variant="link"
            >
              {resetPassword6Labels.backToLogin}
            </Button>
          </Stack>
        </Stack>
        <aside
          aria-label={resetPassword6Labels.mediaLabel}
          className="hidden p-4 md:block"
        >
          <div className="h-full rounded-xl border bg-linear-to-br from-primary/80 via-primary/40 to-muted bg-clip-padding" />
        </aside>
      </Grid>
    )
  },
})
