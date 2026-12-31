import {
  forgotPassword1Labels,
  forgotPassword2Labels,
  forgotPassword6Labels,
} from '@tc96/locales/pt-BR/blocks/auth/forgot-password'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import { Field, FieldError, FieldLabel } from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Input } from '@tc96/primitives/input'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { brand } from '../fixtures/auth.tsx'

/** Pages where a person who forgot the password asks for the link that creates another. */
const meta = preview.meta({
  args: { onFormSubmit: fn() },
  component: Form,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Auth/Forgot Password',
})

/** For asking for the link on a page with a single card, with the way back to sign in. */
export const ForgotPassword1 = meta.story({
  name: 'ForgotPassword1',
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
          <CardTitle render={<h1 />}>{forgotPassword1Labels.title}</CardTitle>
          <CardDescription>{forgotPassword1Labels.description}</CardDescription>
        </CardHeader>
        <CardPanel>
          <Form onFormSubmit={onFormSubmit}>
            <Field name="email">
              <FieldLabel>{forgotPassword1Labels.email}</FieldLabel>
              <Input autoComplete="email" required type="email" />
              <FieldError />
            </Field>
            <Button type="submit">{forgotPassword1Labels.submit}</Button>
          </Form>
        </CardPanel>
      </Card>
      <Button
        className="underline"
        render={<a href="/login" />}
        size="sm"
        variant="link"
      >
        {forgotPassword1Labels.backToLogin}
      </Button>
    </Stack>
  ),
})

/** For asking for the link where the rest of the site is already around the form: only the e-mail. */
export const ForgotPassword2 = meta.story({
  name: 'ForgotPassword2',
  render: ({ onFormSubmit }) => (
    <Stack
      align="center"
      className="min-h-svh p-4 sm:p-6"
      gap="6"
      justify="center"
      render={<main />}
    >
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle render={<h1 />}>{forgotPassword2Labels.title}</CardTitle>
          <CardDescription>{forgotPassword2Labels.description}</CardDescription>
        </CardHeader>
        <CardPanel>
          <Form onFormSubmit={onFormSubmit}>
            <Field name="email">
              <FieldLabel>{forgotPassword2Labels.email}</FieldLabel>
              <Input autoComplete="email" required type="email" />
              <FieldError />
            </Field>
            <Button type="submit">{forgotPassword2Labels.submit}</Button>
          </Form>
        </CardPanel>
      </Card>
    </Stack>
  ),
})

/** For asking for the link without a card, beside an image of the product that leaves on a small screen. */
export const ForgotPassword6 = meta.story({
  name: 'ForgotPassword6',
  render: ({ onFormSubmit }) => (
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
            <Text family="heading" render={<h1 />} size="2xl" weight="semibold">
              {forgotPassword6Labels.title}
            </Text>
            <Text foreground="muted" render={<p />} size="sm">
              {forgotPassword6Labels.description}
            </Text>
          </Stack>
          <Form onFormSubmit={onFormSubmit}>
            <Field name="email">
              <FieldLabel>{forgotPassword6Labels.email}</FieldLabel>
              <Input autoComplete="email" required type="email" />
              <FieldError />
            </Field>
            <Button type="submit">{forgotPassword6Labels.submit}</Button>
          </Form>
          <Button
            className="self-start underline"
            render={<a href="/login" />}
            size="sm"
            variant="link"
          >
            {forgotPassword6Labels.backToLogin}
          </Button>
        </Stack>
      </Stack>
      <aside
        aria-label={forgotPassword6Labels.mediaLabel}
        className="hidden p-4 md:block"
      >
        <div className="h-full rounded-xl border bg-linear-to-br from-primary/80 via-primary/40 to-muted bg-clip-padding" />
      </aside>
    </Grid>
  ),
})
