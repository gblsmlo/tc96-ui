import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldValidity,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Input } from '@tc96/primitives/input'
import { type ComponentProps, type FormEvent, useState } from 'react'

export const subscribeError = 'Please enter a valid email.'

export const disabledArgs = { disabled: true }

export const invalidArgs = { invalid: true }

export const withFieldWidth: Decorator = (Story) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)

export const RequiredMarker = () => (
  <span aria-hidden className="text-destructive-foreground">
    *
  </span>
)

export const ComposedField = ({
  required,
  ...props
}: ComponentProps<typeof Field> & { required?: boolean }) => (
  <Field {...props}>
    <FieldLabel>
      Name
      {required ? <RequiredMarker /> : null}
    </FieldLabel>
    <Input placeholder="Enter your name" required={required} type="text" />
    <FieldDescription>Visible on your profile.</FieldDescription>
    <FieldError match={props.invalid ? true : undefined}>
      Please enter your name.
    </FieldError>
  </Field>
)

export const SubscribeForm = () => {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmittedEmail(String(data.get('email') ?? ''))
  }

  return (
    <Form className="flex w-80 flex-col gap-4" onSubmit={handleSubmit}>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input placeholder="you@example.com" required type="email" />
        <FieldDescription>Product updates, once a month.</FieldDescription>
        <FieldError>{subscribeError}</FieldError>
      </Field>
      <Button type="submit">Subscribe</Button>
      {submittedEmail ? (
        <output aria-live="polite" className="text-muted-foreground text-sm">
          Subscribed {submittedEmail}.
        </output>
      ) : null}
    </Form>
  )
}

export const CreateAccountForm = () => {
  const [submittedName, setSubmittedName] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmittedName(String(data.get('fullName') ?? ''))
  }

  return (
    <Form className="flex w-80 flex-col gap-4" onSubmit={handleSubmit}>
      <Field name="fullName">
        <FieldLabel>
          Full name
          <RequiredMarker />
        </FieldLabel>
        <Input placeholder="Ada Lovelace" required type="text" />
        <FieldError>Please enter your full name.</FieldError>
      </Field>
      <Field name="email">
        <FieldLabel>
          Email
          <RequiredMarker />
        </FieldLabel>
        <Input placeholder="ada@example.com" required type="email" />
        <FieldDescription>Used for account notifications.</FieldDescription>
        <FieldError>Please enter a valid email.</FieldError>
      </Field>
      <Field name="team">
        <FieldLabel>Team</FieldLabel>
        <Input placeholder="Analytical Engine" type="text" />
        <FieldDescription>This field is optional.</FieldDescription>
      </Field>
      <Button type="submit">Create account</Button>
      {submittedName ? (
        <output aria-live="polite" className="text-muted-foreground text-sm">
          Account ready for {submittedName}.
        </output>
      ) : null}
    </Form>
  )
}

export const ValidityField = () => (
  <Field validationMode="onChange">
    <FieldLabel>Email</FieldLabel>
    <Input placeholder="Enter your email" required type="email" />
    <FieldValidity>
      {({ validity }) => (
        <p className="text-muted-foreground text-xs">
          {validity.valid === null
            ? 'Not checked yet.'
            : validity.valid
              ? 'Looks good.'
              : 'Not a valid email yet.'}
        </p>
      )}
    </FieldValidity>
  </Field>
)
