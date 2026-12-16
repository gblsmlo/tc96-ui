import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { Field, FieldError, FieldLabel } from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Input } from '@tc96/primitives/input'
import { expect, waitFor, within } from 'storybook/test'
import {
  clearFormMocks,
  EmailForm,
  emailError,
  formArgs,
  NewProjectForm,
  onSubmit,
  ServerErrorsForm,
  SeveralFieldsForm,
  serverErrorsArgs,
  takenError,
  ValidateActionForm,
  withFormWidth,
} from './form-fixtures.tsx'

const meta = {
  title: 'Primitives/Form/Behaviors',
  component: Form,
  args: formArgs,
  beforeEach: clearFormMocks,
  decorators: [withFormWidth],
  tags: ['!autodocs'],
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

export const TurnsOffBrowserValidation: Story = {
  render: (args) => <EmailForm {...args} />,
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('form')).toHaveAttribute(
      'novalidate',
    )
  },
}

export const BlocksSubmitWhenInvalid: Story = {
  render: (args) => <EmailForm {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
    await expect(
      canvas.getByRole('textbox', { name: 'Email' }),
    ).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText(emailError)).toBeVisible()
  },
}

export const FocusesFirstInvalidField: Story = {
  render: (args) => <SeveralFieldsForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(
      canvas.getByRole('textbox', { name: 'Email' }),
    ).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toHaveFocus()
  },
}

export const SubmitsTypedValuesWhenValid: Story = {
  render: (args) => <SeveralFieldsForm {...args} />,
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

export const ClearsServerErrorWhenValueChanges: Story = {
  args: serverErrorsArgs,
  render: (args) => <ServerErrorsForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(canvas.getByText(takenError)).toBeVisible()
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await userEvent.type(input, 'ada@example.com')
    await waitFor(() => expect(canvas.queryByText(takenError)).toBeNull())
    await expect(input).not.toHaveAttribute('aria-invalid')
  },
}

export const BlocksSubmitWhenSchemaFails: Story = {
  render: (args) => <NewProjectForm onFormSubmit={args.onFormSubmit} />,
  play: async ({ args, canvas, userEvent }) => {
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
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
  },
}

export const FocusesFieldWithSchemaError: Story = {
  render: (args) => <NewProjectForm onFormSubmit={args.onFormSubmit} />,
  play: async ({ canvas, userEvent }) => {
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
    await waitFor(() =>
      expect(
        canvas.getByRole('textbox', { name: 'Budget (USD)' }),
      ).toHaveFocus(),
    )
  },
}

export const ShowsErrorOnlyAfterSubmit: Story = {
  render: (args) => <EmailForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Email' }), 'ada')
    await userEvent.tab()
    await expect(canvas.queryByText(emailError)).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(canvas.getByText(emailError)).toBeVisible()
  },
}

export const ClearsErrorOnceValueIsValid: Story = {
  render: (args) => <EmailForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.type(input, 'ada')
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(canvas.getByText(emailError)).toBeVisible()
    await userEvent.type(input, '@example.com')
    await waitFor(() => expect(canvas.queryByText(emailError)).toBeNull())
  },
}

export const ValidatesOnBlur: Story = {
  args: { validationMode: 'onBlur' },
  render: (args) => <EmailForm {...args} />,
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
  render: (args) => <EmailForm {...args} />,
  play: async ({ canvas, userEvent }) => {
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
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByText(emailError)).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Check email' }))
    await expect(canvas.getByText(emailError)).toBeVisible()
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
  },
}

export const CallsOnSubmitWhenValid: Story = {
  render: () => (
    <Form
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
  tags: ['!dev'],
  play: async ({ canvas, userEvent }) => {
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
  args: serverErrorsArgs,
  render: (args) => (
    <Form {...args}>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input required type="email" />
        <FieldError>{emailError}</FieldError>
      </Field>
    </Form>
  ),
  tags: ['!dev'],
  play: async ({ canvas }) => {
    await expect(canvas.getByText(emailError)).toBeVisible()
    await expect(canvas.queryByText(takenError)).toBeNull()
  },
}

export const SubmitsWithEnterKey: Story = {
  render: (args) => <EmailForm {...args} />,
  tags: ['!dev'],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'ada@example.com{Enter}',
    )
    await expect(args.onFormSubmit).toHaveBeenCalledOnce()
    await expect(args.onFormSubmit).toHaveBeenCalledWith(
      { email: 'ada@example.com' },
      expect.objectContaining({ reason: 'none' }),
    )
  },
}

export const BlocksSubmitWithEnterKeyWhenInvalid: Story = {
  render: (args) => <EmailForm {...args} />,
  tags: ['!dev'],
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.type(input, 'ada{Enter}')
    await expect(args.onFormSubmit).not.toHaveBeenCalled()
    await expect(await canvas.findByText(emailError)).toBeVisible()
    await expect(input).toHaveAttribute('aria-invalid', 'true')
  },
}

export const LeavesDisabledFieldOutOfSubmit: Story = {
  render: (args) => (
    <Form {...args}>
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input defaultValue="Ada Lovelace" type="text" />
      </Field>
      <Field disabled name="team">
        <FieldLabel>Team</FieldLabel>
        <Input defaultValue="Analytical Engine" type="text" />
      </Field>
      <Button type="submit">Submit</Button>
    </Form>
  ),
  tags: ['!dev'],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(args.onFormSubmit).toHaveBeenCalledOnce()
    await expect(args.onFormSubmit).toHaveBeenCalledWith(
      { name: 'Ada Lovelace' },
      expect.anything(),
    )
  },
}

export const StacksFieldsByDefault: Story = {
  tags: ['!dev'],
  render: () => (
    <Form aria-label="Contact">
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" />
      </Field>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const form = within(canvasElement).getByRole('form', { name: 'Contact' })
    await expect(form.tagName).toBe('FORM')
    const style = getComputedStyle(form)
    await expect(style.display).toBe('flex')
    await expect(style.flexDirection).toBe('column')
    await expect(style.rowGap).toBe('16px')
  },
}
