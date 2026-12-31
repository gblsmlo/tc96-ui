import { magicLink6Labels } from '@tc96/locales/pt-BR/blocks/auth/magic-link'
import { Button } from '@tc96/primitives/button'
import { Field, FieldError, FieldLabel } from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Input } from '@tc96/primitives/input'
import { Separator } from '@tc96/primitives/separator'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { brand, providers } from '../fixtures/auth.tsx'

/** Pages where a person signs in without a password, with a link sent by e-mail. */
const meta = preview.meta({
  args: { onFormSubmit: fn() },
  component: Form,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Auth/Magic Link',
})

/** For asking for the link without a card, beside an image of the product that leaves on a small screen. */
export const MagicLink6 = meta.story({
  name: 'MagicLink6',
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
              {magicLink6Labels.title}
            </Text>
            <Text foreground="muted" render={<p />} size="sm">
              {magicLink6Labels.description}
            </Text>
          </Stack>
          <Form onFormSubmit={onFormSubmit}>
            <Field name="email">
              <FieldLabel>{magicLink6Labels.email}</FieldLabel>
              <Input autoComplete="email" required type="email" />
              <FieldError />
            </Field>
            <Button type="submit">{magicLink6Labels.submit}</Button>
          </Form>
          <Stack gap="4">
            <Stack align="center" aria-hidden="true" direction="row" gap="3">
              <Separator className="flex-1" />
              <Text foreground="muted" size="xs">
                {magicLink6Labels.providersSeparator}
              </Text>
              <Separator className="flex-1" />
            </Stack>
            <Grid className="min-w-0" columns={2} render={<fieldset />}>
              <legend className="sr-only">
                {magicLink6Labels.providersGroup}
              </legend>
              {providers.map((provider) => (
                <Button
                  aria-label={magicLink6Labels.providerContinue(provider.label)}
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
              {magicLink6Labels.noAccount}
            </Text>
            <Button
              className="underline"
              render={<a href="/signup" />}
              size="sm"
              variant="link"
            >
              {magicLink6Labels.signup}
            </Button>
          </Stack>
        </Stack>
      </Stack>
      <aside
        aria-label={magicLink6Labels.mediaLabel}
        className="hidden p-4 md:block"
      >
        <div className="h-full rounded-xl border bg-linear-to-br from-primary/80 via-primary/40 to-muted bg-clip-padding" />
      </aside>
    </Grid>
  ),
})
