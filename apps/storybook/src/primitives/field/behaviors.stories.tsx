import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Field, FieldError, FieldLabel } from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Input } from '@tc96/primitives/input'
import { expect, waitFor } from 'storybook/test'
import {
  ComposedField,
  CreateAccountForm,
  disabledArgs,
  invalidArgs,
  SubscribeForm,
  subscribeError,
  ValidityField,
  withFieldWidth,
} from './field-fixtures.tsx'

const meta = {
  title: 'Primitives/Field/Behaviors',
  component: Field,
  decorators: [withFieldWidth],
  render: (args) => <ComposedField {...args} />,
  tags: ['!autodocs'],
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

export const LinksLabelAndDescriptionToControl: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox')
    await expect(input).toHaveAccessibleName('Name')
    await expect(input).toHaveAccessibleDescription('Visible on your profile.')
  },
}

export const InvalidLinksErrorToControl: Story = {
  args: invalidArgs,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Name' })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Please enter your name.')).toBeVisible()
    await expect(input).toHaveAccessibleDescription(
      'Visible on your profile. Please enter your name.',
    )
  },
}

export const DisabledIgnoresTyping: Story = {
  args: disabledArgs,
  tags: ['!dev'],
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Name' })
    await userEvent.tab()
    await expect(input).not.toHaveFocus()
    await userEvent.type(input, 'Ada')
    await expect(input).toHaveValue('')
  },
}

export const MarksFocusedWhileControlHasFocus: Story = {
  tags: ['!dev'],
  play: async ({ canvas, canvasElement, userEvent }) => {
    const field = canvasElement.querySelector('[data-slot="field"]')
    await expect(field).not.toHaveAttribute('data-focused')
    await userEvent.click(canvas.getByText('Name'))
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toHaveFocus()
    await expect(field).toHaveAttribute('data-focused')
    await userEvent.tab()
    await expect(field).not.toHaveAttribute('data-focused')
  },
}

export const MarksDirtyWhenValueChanges: Story = {
  tags: ['!dev'],
  play: async ({ canvas, canvasElement, userEvent }) => {
    const field = canvasElement.querySelector('[data-slot="field"]')
    await expect(field).not.toHaveAttribute('data-dirty')
    await userEvent.type(canvas.getByRole('textbox', { name: 'Name' }), 'Ada')
    await expect(field).toHaveAttribute('data-dirty')
  },
}

export const MarksTouchedAfterBlur: Story = {
  tags: ['!dev'],
  play: async ({ canvas, canvasElement, userEvent }) => {
    const field = canvasElement.querySelector('[data-slot="field"]')
    await userEvent.click(canvas.getByRole('textbox', { name: 'Name' }))
    await expect(field).not.toHaveAttribute('data-touched')
    await userEvent.tab()
    await expect(field).toHaveAttribute('data-touched')
  },
}

export const ShowsCustomValidateMessage: Story = {
  render: () => (
    <Field
      name="username"
      validate={(value) => (value === 'ada' ? 'That name is taken.' : null)}
      validationMode="onChange"
    >
      <FieldLabel>Username</FieldLabel>
      <Input type="text" />
      <FieldError />
    </Field>
  ),
  tags: ['!dev'],
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Username' })
    await userEvent.type(input, 'ada')
    await expect(await canvas.findByText('That name is taken.')).toBeVisible()
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await userEvent.type(input, 'm')
    await waitFor(() =>
      expect(canvas.queryByText('That name is taken.')).toBeNull(),
    )
    await expect(input).not.toHaveAttribute('aria-invalid')
  },
}

export const UpdatesValidityWhileTyping: Story = {
  render: () => <ValidityField />,
  play: async ({ canvas, userEvent }) => {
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

export const ShowsErrorAfterSubmit: Story = {
  render: () => <SubscribeForm />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(canvas.queryByText(subscribeError)).toBeNull()
    await expect(input).not.toHaveAttribute('aria-invalid')
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(await canvas.findByText(subscribeError)).toBeVisible()
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.queryByRole('status')).toBeNull()
  },
}

export const FocusesInvalidControlAfterSubmit: Story = {
  render: () => <SubscribeForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await waitFor(() =>
      expect(canvas.getByRole('textbox', { name: 'Email' })).toHaveFocus(),
    )
  },
}

export const ClearsErrorWhenValueBecomesValid: Story = {
  render: () => <SubscribeForm />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(await canvas.findByText(subscribeError)).toBeVisible()
    await userEvent.type(input, 'team@tc96.dev')
    await waitFor(() => expect(canvas.queryByText(subscribeError)).toBeNull())
    await expect(input).not.toHaveAttribute('aria-invalid')
  },
}

export const SubmitsValidValue: Story = {
  render: () => <SubscribeForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'team@tc96.dev',
    )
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
  play: async ({ canvas, userEvent }) => {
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

export const SubmitsWhenRequiredFieldsAreFilled: Story = {
  render: () => <CreateAccountForm />,
  play: async ({ canvas, userEvent }) => {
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
