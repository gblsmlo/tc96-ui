import { otp1Labels } from '@tc96/locales/pt-BR/blocks/auth/otp'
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
import { IconFrame } from '@tc96/primitives/icon-frame'
import { OTPField, OTPFieldInput } from '@tc96/primitives/otp-field'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useId } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { brand } from '../fixtures/auth.tsx'
import { verification } from './fixtures/otp.ts'

/** Pages where a person types the code that proves who they are. */
const meta = preview.meta({
  args: { onFormSubmit: fn() },
  component: Form,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Auth/OTP',
})

/** For the code sent by e-mail or SMS: one box per digit, sent only when the person confirms. */
export const Otp1 = meta.story({
  name: 'Otp1',
  render: function Render({ onFormSubmit }) {
    const firstDigitId = useId()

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
            <CardTitle render={<h1 />}>{otp1Labels.title}</CardTitle>
            <CardDescription>
              {otp1Labels.description(
                verification.codeLength,
                verification.destination,
              )}
            </CardDescription>
          </CardHeader>
          <CardPanel>
            <Form onFormSubmit={onFormSubmit}>
              <Field className="items-center" name="code">
                <FieldLabel>{otp1Labels.code}</FieldLabel>
                <OTPField length={verification.codeLength} required>
                  {Array.from(
                    { length: verification.codeLength },
                    (_, index) => (
                      <OTPFieldInput
                        aria-label={otp1Labels.digit(
                          index + 1,
                          verification.codeLength,
                        )}
                        aria-labelledby={index === 0 ? firstDigitId : undefined}
                        key={index}
                      />
                    ),
                  )}
                </OTPField>
                <span hidden id={firstDigitId}>
                  {otp1Labels.digit(1, verification.codeLength)}
                </span>
                <FieldError />
              </Field>
              <Button type="submit">{otp1Labels.submit}</Button>
            </Form>
          </CardPanel>
        </Card>
        <Stack align="center" direction="row" gap="1" wrap>
          <Text foreground="muted" size="sm">
            {otp1Labels.didNotReceive}
          </Text>
          <Button className="underline" size="sm" variant="link">
            {otp1Labels.resend}
          </Button>
        </Stack>
      </Stack>
    )
  },
})
