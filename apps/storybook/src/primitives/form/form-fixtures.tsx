import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form, type FormPrimitive } from '@tc96/primitives/form'
import { Input } from '@tc96/primitives/input'
import { type ComponentProps, useRef, useState } from 'react'
import { fn } from 'storybook/test'
import { z } from 'zod'

export const onFormSubmit = fn()
export const onSubmit = fn()

export const formArgs = { onFormSubmit }

export const clearFormMocks = () => {
  onFormSubmit.mockClear()
  onSubmit.mockClear()
}

export const withFormWidth: Decorator = (Story) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)

export const emailError = 'Enter a valid email address.'
export const takenError = 'This email is already registered.'

export const EmailForm = (props: ComponentProps<typeof Form>) => (
  <Form {...props}>
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input placeholder="you@example.com" required type="email" />
      <FieldDescription>We send the receipt to this address.</FieldDescription>
      <FieldError>{emailError}</FieldError>
    </Field>
    <Button type="submit">Submit</Button>
  </Form>
)

export const SeveralFieldsForm = (props: ComponentProps<typeof Form>) => (
  <Form {...props}>
    <Field name="name">
      <FieldLabel>Name</FieldLabel>
      <Input required type="text" />
      <FieldError>Enter a name.</FieldError>
    </Field>
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input placeholder="you@example.com" required type="email" />
      <FieldError>{emailError}</FieldError>
    </Field>
    <Button type="submit">Submit</Button>
  </Form>
)

export const ServerErrorsForm = (props: ComponentProps<typeof Form>) => (
  <Form {...props}>
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input required type="email" />
      <FieldError />
    </Field>
    <Button type="submit">Submit</Button>
  </Form>
)

export const serverErrorsArgs = { errors: { email: takenError } }

export const ValidateActionForm = (props: ComponentProps<typeof Form>) => {
  const actionsRef = useRef<FormPrimitive.Actions>(null)
  return (
    <div className="flex flex-col gap-4">
      <Form actionsRef={actionsRef} {...props}>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input required type="email" />
          <FieldError>{emailError}</FieldError>
        </Field>
      </Form>
      <Button
        onClick={() => actionsRef.current?.validate('email')}
        variant="outline"
      >
        Check email
      </Button>
    </div>
  )
}

const projectSchema = z.object({
  budget: z.coerce
    .number<string>({ error: 'Enter the budget as a number.' })
    .positive('Enter a budget above zero.'),
  name: z.string().trim().min(1, 'Enter a project name.'),
})

export const NewProjectForm = ({
  onFormSubmit: submit,
}: Pick<ComponentProps<typeof Form>, 'onFormSubmit'>) => {
  const [errors, setErrors] = useState<Record<string, string | string[]>>({})

  const handleSubmit: NonNullable<typeof submit> = (values, details) => {
    const result = projectSchema.safeParse(values)
    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors)
      return
    }
    setErrors({})
    submit?.(result.data, details)
  }

  return (
    <Form errors={errors} onFormSubmit={handleSubmit}>
      <Field name="name">
        <FieldLabel>Project name</FieldLabel>
        <Input placeholder="Website redesign" type="text" />
        <FieldError />
      </Field>
      <Field name="budget">
        <FieldLabel>Budget (USD)</FieldLabel>
        <Input inputMode="decimal" placeholder="12000" type="text" />
        <FieldDescription>The total for the whole project.</FieldDescription>
        <FieldError />
      </Field>
      <Button type="submit">Create project</Button>
    </Form>
  )
}
