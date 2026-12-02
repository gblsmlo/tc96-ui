import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/ui/button'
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
} from '@tc96/ui/dialog'
import { Field, FieldDescription, FieldError, FieldLabel } from '@tc96/ui/field'
import { Form, type FormPrimitive } from '@tc96/ui/form'
import { Input } from '@tc96/ui/input'
import { type ComponentProps, useRef, useState } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { z } from 'zod'

const onFormSubmit = fn()
const onSubmit = fn()

const emailError = 'Enter a valid email address.'
const takenError = 'This email is already registered.'

const EmailForm = (props: ComponentProps<typeof Form>) => (
  <Form className="flex flex-col gap-4" {...props}>
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input placeholder="you@example.com" required type="email" />
      <FieldDescription>We send the receipt to this address.</FieldDescription>
      <FieldError>{emailError}</FieldError>
    </Field>
    <Button type="submit">Submit</Button>
  </Form>
)

const SeveralFieldsForm = (props: ComponentProps<typeof Form>) => (
  <Form className="flex flex-col gap-4" {...props}>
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

const ValidateActionForm = (props: ComponentProps<typeof Form>) => {
  const actionsRef = useRef<FormPrimitive.Actions>(null)
  return (
    <div className="flex flex-col gap-4">
      <Form actionsRef={actionsRef} className="flex flex-col gap-4" {...props}>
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

const NewProjectForm = ({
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
    <Form
      className="flex flex-col gap-4"
      errors={errors}
      onFormSubmit={handleSubmit}
    >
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

const meta = {
  args: { onFormSubmit },
  beforeEach: () => {
    onFormSubmit.mockClear()
    onSubmit.mockClear()
  },
  component: Form,
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  title: 'Primitives/Form',
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => <EmailForm {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvasElement.querySelector('form')).toHaveAttribute(
      'novalidate',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
    await expect(
      canvas.getByRole('textbox', { name: 'Email' }),
    ).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText(emailError)).toBeVisible()
  },
}

export const SeveralFields: Story = {
  render: (args) => <SeveralFieldsForm {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const name = canvas.getByRole('textbox', { name: 'Name' })
    const email = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    await expect(name).toHaveAttribute('aria-invalid', 'true')
    await expect(name).toHaveFocus()
    await userEvent.type(name, 'Ada Lovelace')
    await userEvent.type(email, 'ada@example.com')
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(args.onFormSubmit).toHaveBeenCalledOnce()
    await expect(args.onFormSubmit).toHaveBeenCalledWith(
      { email: 'ada@example.com', name: 'Ada Lovelace' },
      expect.objectContaining({ reason: 'none' }),
    )
  },
}

export const Inline: Story = {
  render: (args) => (
    <Form className="flex items-start gap-2" {...args}>
      <Field className="flex-1" name="email">
        <FieldLabel className="sr-only">Email</FieldLabel>
        <Input placeholder="you@example.com" required type="email" />
        <FieldError>{emailError}</FieldError>
      </Field>
      <Button type="submit">Submit</Button>
    </Form>
  ),
}

export const InDialog: Story = {
  render: (args) => (
    <Dialog defaultOpen>
      <DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Describe what the form changes.</DialogDescription>
        </DialogHeader>
        <Form className="contents" {...args}>
          <DialogPanel>
            <Field name="email">
              <FieldLabel>Email</FieldLabel>
              <Input placeholder="you@example.com" required type="email" />
              <FieldError>{emailError}</FieldError>
            </Field>
          </DialogPanel>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Submit</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  ),
}

export const ServerErrors: Story = {
  render: (args) => (
    <Form
      className="flex flex-col gap-4"
      {...args}
      errors={{ email: takenError }}
    >
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input required type="email" />
        <FieldError />
      </Field>
      <Button type="submit">Submit</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(canvas.getByText(takenError)).toBeVisible()
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await userEvent.type(input, 'ada@example.com')
    await waitFor(() => expect(canvas.queryByText(takenError)).toBeNull())
    await expect(input).not.toHaveAttribute('aria-invalid')
  },
}

export const ValidatedWithSchema: Story = {
  render: (args) => <NewProjectForm onFormSubmit={args.onFormSubmit} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Project name' }),
      'Website redesign',
    )
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Budget (USD)' }),
      '0',
    )
    await userEvent.click(
      canvas.getByRole('button', { name: 'Create project' }),
    )
    await expect(
      await canvas.findByText('Enter a budget above zero.'),
    ).toBeVisible()
    await waitFor(() =>
      expect(
        canvas.getByRole('textbox', { name: 'Budget (USD)' }),
      ).toHaveFocus(),
    )
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
  },
}

export const ValidatesOnSubmit: Story = {
  render: (args) => <EmailForm {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.type(input, 'ada')
    await userEvent.tab()
    await expect(canvas.queryByText(emailError)).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(canvas.getByText(emailError)).toBeVisible()
    await userEvent.type(input, '@example.com')
    await waitFor(() => expect(canvas.queryByText(emailError)).toBeNull())
  },
}

export const ValidatesOnBlur: Story = {
  args: { validationMode: 'onBlur' },
  render: (args) => <EmailForm {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByRole('textbox', { name: 'Email' }), 'ada')
    await expect(canvas.queryByText(emailError)).toBeNull()
    await userEvent.tab()
    await expect(canvas.getByText(emailError)).toBeVisible()
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
  },
}

export const ValidatesOnChange: Story = {
  args: { validationMode: 'onChange' },
  render: (args) => <EmailForm {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.type(input, 'ada')
    await expect(input).toHaveFocus()
    await expect(await canvas.findByText(emailError)).toBeVisible()
    await userEvent.type(input, '@example.com')
    await waitFor(() => expect(canvas.queryByText(emailError)).toBeNull())
  },
}

export const ValidatesThroughActionsRef: Story = {
  render: (args) => <ValidateActionForm {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByText(emailError)).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Check email' }))
    await expect(canvas.getByText(emailError)).toBeVisible()
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
  },
}

export const NoLayoutOfItsOwn: Story = {
  render: () => (
    <Form aria-label="Contact">
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" />
      </Field>
    </Form>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const form = within(canvasElement).getByRole('form', { name: 'Contact' })
    await expect(form.tagName).toBe('FORM')
    await expect(form).not.toHaveAttribute('class')
    await expect(getComputedStyle(form).display).toBe('block')
  },
}

export const CallsOnSubmitWhenValid: Story = {
  render: () => (
    <Form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit(Object.fromEntries(new FormData(event.currentTarget)))
      }}
    >
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input required type="email" />
        <FieldError>{emailError}</FieldError>
      </Field>
      <Button type="submit">Submit</Button>
    </Form>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const submit = canvas.getByRole('button', { name: 'Submit' })
    await userEvent.click(submit)
    await expect(onSubmit).not.toHaveBeenCalled()
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'ada@example.com',
    )
    await userEvent.click(submit)
    await expect(onSubmit).toHaveBeenCalledOnce()
    await expect(onSubmit).toHaveBeenCalledWith({ email: 'ada@example.com' })
  },
}

export const ErrorChildrenReplaceErrors: Story = {
  render: () => (
    <Form className="flex flex-col gap-4" errors={{ email: takenError }}>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input required type="email" />
        <FieldError>{emailError}</FieldError>
      </Field>
    </Form>
  ),
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText(emailError)).toBeVisible()
    await expect(canvas.queryByText(takenError)).toBeNull()
  },
}
