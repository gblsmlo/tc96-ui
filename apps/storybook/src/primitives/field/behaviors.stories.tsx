import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field } from '@tc96/primitives/field'
import { expect, waitFor } from 'storybook/test'
import {
  ConstraintErrorsForm,
  EmailValidityField,
  FieldColumn,
  NameField,
  nameDescription,
  nameError,
  SubscribeForm,
  subscribeError,
} from './field-fixtures.tsx'

const meta = {
  title: 'Primitives/Field/Behaviors',
  component: Field,
  tags: ['!autodocs'],
  decorators: [FieldColumn],
  render: (args) => <NameField {...args} />,
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

export const LabelNamesAndDescriptionDescribesTheControl: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox')
    await expect(input).toHaveAccessibleName('Name')
    await expect(input).toHaveAccessibleDescription(nameDescription)
  },
}

export const DisabledFieldDisablesTheControl: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toBeDisabled()
  },
}

export const InvalidFieldDescribesTheControlWithTheError: Story = {
  args: { invalid: true },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Name' })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText(nameError)).toBeVisible()
    await expect(input).toHaveAccessibleDescription(
      `${nameDescription} ${nameError}`,
    )
  },
}

export const ValidityReportsAsYouType: Story = {
  render: (args) => <EmailValidityField {...args} />,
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

export const ErrorAppearsOnlyAfterSubmit: Story = {
  render: (args) => <SubscribeForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(canvas.queryByText(subscribeError)).toBeNull()
    await expect(input).not.toHaveAttribute('aria-invalid')
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(await canvas.findByText(subscribeError)).toBeVisible()
    await expect(input).toHaveAttribute('aria-invalid', 'true')
  },
}

export const SubmitFocusesTheInvalidControl: Story = {
  render: (args) => <SubscribeForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await waitFor(() => expect(input).toHaveFocus())
    await expect(input).toHaveFocus()
  },
}

export const ErrorClearsWhenTheValueChanges: Story = {
  render: (args) => <SubscribeForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(await canvas.findByText(subscribeError)).toBeVisible()
    await userEvent.type(input, 'team@example.com')
    await waitFor(() => expect(canvas.queryByText(subscribeError)).toBeNull())
    await expect(input).not.toHaveAttribute('aria-invalid')
  },
}

export const MissingValueShowsItsOwnError: Story = {
  render: (args) => <ConstraintErrorsForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(await canvas.findByText('Enter an email.')).toBeVisible()
    await expect(canvas.queryByText('Enter a valid email address.')).toBeNull()
  },
}

export const WrongTypeShowsItsOwnError: Story = {
  render: (args) => <ConstraintErrorsForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'not-an-email',
    )
    await expect(
      await canvas.findByText('Enter a valid email address.'),
    ).toBeVisible()
    await expect(canvas.queryByText('Enter an email.')).toBeNull()
  },
}
