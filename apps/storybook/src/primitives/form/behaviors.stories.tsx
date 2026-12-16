import type { Meta, StoryObj } from '@storybook/react-vite'
import { Form } from '@tc96/primitives/form'
import type { ComponentProps } from 'react'
import { expect, fn, waitFor } from 'storybook/test'
import {
  EmailForm,
  ErrorChildrenForm,
  emailError,
  FormColumn,
  NativeSubmitForm,
  ServerErrorForm,
  StackedFieldsForm,
  takenError,
  ValidateActionForm,
} from './form-fixtures.tsx'

type FormBehaviorArgs = ComponentProps<typeof Form> & {
  onValidSubmit?: (values: Record<string, FormDataEntryValue>) => void
}

const meta = {
  title: 'Primitives/Form/Behaviors',
  component: Form,
  tags: ['!autodocs'],
  args: { onFormSubmit: fn() },
  decorators: [FormColumn],
  render: ({ onValidSubmit: _, ...args }) => <EmailForm {...args} />,
} satisfies Meta<FormBehaviorArgs>

export default meta

type Story = StoryObj<FormBehaviorArgs>

export const InvalidSubmitShowsTheErrorAndDoesNotSubmit: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(
      canvas.getByRole('textbox', { name: 'Email' }),
    ).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText(emailError)).toBeVisible()
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
  },
}

export const InvalidSubmitFocusesTheFirstInvalidField: Story = {
  render: ({ onValidSubmit: _, ...args }) => <StackedFieldsForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toHaveFocus()
  },
}

export const ValidSubmitCallsOnFormSubmitWithTheValues: Story = {
  render: ({ onValidSubmit: _, ...args }) => <StackedFieldsForm {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Name' }),
      'Ada Lovelace',
    )
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'ada@example.com',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(args.onFormSubmit).toHaveBeenCalledOnce()
    await expect(args.onFormSubmit).toHaveBeenCalledWith(
      { email: 'ada@example.com', name: 'Ada Lovelace' },
      expect.objectContaining({ reason: 'none' }),
    )
  },
}

export const ServerErrorClearsWhenTheValueChanges: Story = {
  args: { errors: { email: takenError } },
  render: ({ onValidSubmit: _, ...args }) => <ServerErrorForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(canvas.getByText(takenError)).toBeVisible()
    await userEvent.type(input, 'ada@example.com')
    await waitFor(() => expect(canvas.queryByText(takenError)).toBeNull())
    await expect(input).not.toHaveAttribute('aria-invalid')
  },
}

export const ValidatesOnSubmit: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Email' }), 'ada')
    await userEvent.tab()
    await expect(canvas.queryByText(emailError)).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(canvas.getByText(emailError)).toBeVisible()
  },
}

export const SubmitErrorClearsWhenTheValueChanges: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.type(input, 'ada')
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(canvas.getByText(emailError)).toBeVisible()
    await userEvent.type(input, '@example.com')
    await waitFor(() => expect(canvas.queryByText(emailError)).toBeNull())
    await expect(canvas.queryByText(emailError)).toBeNull()
  },
}

export const ValidatesOnBlur: Story = {
  args: { validationMode: 'onBlur' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Email' }), 'ada')
    await expect(canvas.queryByText(emailError)).toBeNull()
    await userEvent.tab()
    await expect(canvas.getByText(emailError)).toBeVisible()
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
  },
}

export const ValidatesOnChange: Story = {
  args: { validationMode: 'onChange' },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.type(input, 'ada')
    await expect(input).toHaveFocus()
    await expect(await canvas.findByText(emailError)).toBeVisible()
  },
}

export const ValidatesThroughActionsRef: Story = {
  render: ({ onValidSubmit: _, ...args }) => <ValidateActionForm {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByText(emailError)).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Check email' }))
    await expect(canvas.getByText(emailError)).toBeVisible()
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
  },
}

export const InvalidSubmitDoesNotCallOnSubmit: Story = {
  args: { onValidSubmit: fn() },
  render: ({ onValidSubmit, ...args }) => (
    <NativeSubmitForm {...args} onSubmit={onValidSubmit} />
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(canvas.getByText(emailError)).toBeVisible()
    await expect(args.onValidSubmit).not.toHaveBeenCalled()
  },
}

export const ValidSubmitCallsOnSubmit: Story = {
  args: { onValidSubmit: fn() },
  render: ({ onValidSubmit, ...args }) => (
    <NativeSubmitForm {...args} onSubmit={onValidSubmit} />
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'ada@example.com',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(args.onValidSubmit).toHaveBeenCalledOnce()
    await expect(args.onValidSubmit).toHaveBeenCalledWith({
      email: 'ada@example.com',
    })
  },
}

export const ErrorChildrenReplaceErrors: Story = {
  args: { errors: { email: takenError } },
  render: ({ onValidSubmit: _, ...args }) => <ErrorChildrenForm {...args} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText(emailError)).toBeVisible()
    await expect(canvas.queryByText(takenError)).toBeNull()
  },
}
