import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  FieldValidity,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Input } from '@tc96/primitives/input'
import { Radio, RadioGroup } from '@tc96/primitives/radio-group'
import { Textarea } from '@tc96/primitives/textarea'
import { type ComponentProps, type FormEvent, useState } from 'react'
import { expect, userEvent, waitFor, within } from 'storybook/test'

const subscribeError = 'Please enter a valid email.'

const RequiredMarker = () => (
  <span aria-hidden className="text-destructive-foreground">
    *
  </span>
)

const ComposedField = ({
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

const SubscribeForm = () => {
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

const CreateAccountForm = () => {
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

const meta = {
  component: Field,
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  subcomponents: {
    FieldControl,
    FieldDescription,
    FieldError,
    FieldItem,
    FieldLabel,
    FieldValidity,
  },
  title: 'Primitives/Field',
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => <ComposedField {...args} />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox')
    await expect(input).toHaveAccessibleName('Name')
    await expect(input).toHaveAccessibleDescription('Visible on your profile.')
  },
}

export const Required: Story = {
  render: (args) => <ComposedField {...args} required />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox')
    await expect(input).toBeRequired()
    await expect(input).toHaveAccessibleName('Name')
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => <ComposedField {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toBeDisabled()
    await expect(
      canvasElement.querySelector('[data-slot="field"]'),
    ).toHaveAttribute('data-disabled')
    await expect(canvas.getByText('Name')).toHaveAttribute('data-disabled')
  },
}

export const Invalid: Story = {
  args: { invalid: true },
  render: (args) => <ComposedField {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Name' })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Please enter your name.')).toBeVisible()
    await expect(input).toHaveAccessibleDescription(
      'Visible on your profile. Please enter your name.',
    )
  },
}

export const WithoutDescription: Story = {
  render: () => (
    <Field>
      <FieldLabel>Name</FieldLabel>
      <Input placeholder="Enter your name" type="text" />
    </Field>
  ),
}

export const WithTextarea: Story = {
  render: () => (
    <Field>
      <FieldLabel>Notes</FieldLabel>
      <Textarea placeholder="Enter your notes" />
      <FieldDescription>Visible on your profile.</FieldDescription>
    </Field>
  ),
}

export const CheckboxInLabel: Story = {
  render: () => (
    <Field>
      <FieldLabel>
        <Checkbox />
        Accept terms
      </FieldLabel>
    </Field>
  ),
}

export const RadioItems: Story = {
  render: () => (
    <Field name="size">
      <span className="font-medium text-sm" id="field-radio-items-label">
        Size
      </span>
      <RadioGroup
        aria-labelledby="field-radio-items-label"
        defaultValue="small"
      >
        {['small', 'medium', 'large'].map((size) => (
          <FieldItem key={size}>
            <FieldLabel>
              <Radio value={size} />
              {size[0]?.toUpperCase()}
              {size.slice(1)}
            </FieldLabel>
          </FieldItem>
        ))}
      </RadioGroup>
    </Field>
  ),
}

export const WithFieldControl: Story = {
  render: () => (
    <Field>
      <FieldLabel>Volume</FieldLabel>
      <FieldControl className="w-full" defaultValue={50} type="range" />
      <FieldDescription>Drag to set the level.</FieldDescription>
    </Field>
  ),
}

export const WithValidity: Story = {
  render: () => (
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
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(canvas.getByText('Not checked yet.')).toBeVisible()
    await userEvent.type(input, 'ada')
    await expect(
      await canvas.findByText('Not a valid email yet.'),
    ).toBeVisible()
    await userEvent.type(input, '@example.com')
    await expect(await canvas.findByText('Looks good.')).toBeVisible()
  },
}

export const ErrorOnSubmit: Story = {
  render: () => <SubscribeForm />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(canvas.queryByText(subscribeError)).toBeNull()
    await expect(input).not.toHaveAttribute('aria-invalid')
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(await canvas.findByText(subscribeError)).toBeVisible()
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await waitFor(() => expect(input).toHaveFocus())
    await expect(canvas.queryByRole('status')).toBeNull()
    await userEvent.type(input, 'team@tc96.dev')
    await waitFor(() => expect(canvas.queryByText(subscribeError)).toBeNull())
    await expect(input).not.toHaveAttribute('aria-invalid')
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Subscribed team@tc96.dev.',
    )
  },
}

export const ErrorMatchesConstraint: Story = {
  render: () => (
    <Form className="flex w-80 flex-col gap-4">
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input placeholder="you@example.com" required type="email" />
        <FieldError match="valueMissing">Enter an email.</FieldError>
        <FieldError match="typeMismatch">
          Enter a valid email address.
        </FieldError>
      </Field>
      <Button type="submit">Save</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(await canvas.findByText('Enter an email.')).toBeVisible()
    await expect(canvas.queryByText('Enter a valid email address.')).toBeNull()
    await userEvent.type(input, 'not-an-email')
    await expect(
      await canvas.findByText('Enter a valid email address.'),
    ).toBeVisible()
    await expect(canvas.queryByText('Enter an email.')).toBeNull()
  },
}

export const InForm: Story = {
  render: () => <CreateAccountForm />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Full name' }),
      'Ada Lovelace',
    )
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'ada@example.com',
    )
    await userEvent.click(
      canvas.getByRole('button', { name: 'Create account' }),
    )
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Account ready for Ada Lovelace.',
    )
  },
}
