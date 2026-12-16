import type { Decorator } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@tc96/primitives/dialog'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form, type FormPrimitive } from '@tc96/primitives/form'
import { Input } from '@tc96/primitives/input'
import { type ComponentProps, useRef } from 'react'

export const emailError = 'Enter a valid email address.'
export const takenError = 'This email is already registered.'

type FormProps = ComponentProps<typeof Form>

export const EmailForm = (props: FormProps) => (
  <Form {...props}>
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input required type="email" />
      <FieldDescription>We send the receipt to this address.</FieldDescription>
      <FieldError>{emailError}</FieldError>
    </Field>
    <Button type="submit">Submit</Button>
  </Form>
)

export const StackedFieldsForm = (props: FormProps) => (
  <Form {...props}>
    <Field name="name">
      <FieldLabel>Name</FieldLabel>
      <Input required type="text" />
      <FieldError>Enter a name.</FieldError>
    </Field>
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input required type="email" />
      <FieldError>{emailError}</FieldError>
    </Field>
    <Button type="submit">Submit</Button>
  </Form>
)

export const ButtonBesideFieldForm = (props: FormProps) => (
  <Form className="flex-row items-start gap-2" {...props}>
    <Field className="flex-1" name="email">
      <FieldLabel className="sr-only">Email</FieldLabel>
      <Input required type="email" />
      <FieldError>{emailError}</FieldError>
    </Field>
    <Button type="submit">Submit</Button>
  </Form>
)

export const FormInDialog = (props: FormProps) => (
  <Dialog defaultOpen>
    <DialogTrigger render={<Button variant="outline" />}>
      Change email
    </DialogTrigger>
    <DialogPopup>
      <DialogHeader>
        <DialogTitle>Change email</DialogTitle>
        <DialogDescription>
          The receipts go to the new address.
        </DialogDescription>
      </DialogHeader>
      <Form className="contents" {...props}>
        <DialogPanel>
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
            <Input required type="email" />
            <FieldError>{emailError}</FieldError>
          </Field>
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <Button type="submit">Submit</Button>
        </DialogFooter>
      </Form>
    </DialogPopup>
  </Dialog>
)

export const ServerErrorForm = (props: FormProps) => (
  <Form {...props}>
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input required type="email" />
      <FieldError />
    </Field>
    <Button type="submit">Submit</Button>
  </Form>
)

export const ErrorChildrenForm = (props: FormProps) => (
  <Form {...props}>
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input required type="email" />
      <FieldError>{emailError}</FieldError>
    </Field>
  </Form>
)

export const ValidateActionForm = (props: FormProps) => {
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

export const NativeSubmitForm = ({
  onSubmit,
  ...props
}: Omit<FormProps, 'onSubmit'> & {
  onSubmit?: (values: Record<string, FormDataEntryValue>) => void
}) => (
  <Form
    {...props}
    onSubmit={(event) => {
      event.preventDefault()
      onSubmit?.(Object.fromEntries(new FormData(event.currentTarget)))
    }}
  >
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input required type="email" />
      <FieldError>{emailError}</FieldError>
    </Field>
    <Button type="submit">Submit</Button>
  </Form>
)

export const FormColumn: Decorator = (Story) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)
