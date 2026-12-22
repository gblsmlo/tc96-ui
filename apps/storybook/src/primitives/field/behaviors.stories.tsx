import { Field } from '@tc96/primitives/field'
import { expect, fireEvent, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ConstraintErrorsForm,
  EmailValidityField,
  FieldColumn,
  NameField,
  nameDescription,
  nameError,
  SizeRadioField,
  SubscribeForm,
  subscribeError,
} from './field-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Field/Behaviors',
  component: Field,
  tags: ['!autodocs'],
  decorators: [FieldColumn],
  render: (args) => <NameField {...args} />,
})

export const LabelNamesAndDescriptionDescribesTheControl = meta.story({
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox')
    await expect(input).toHaveAccessibleName('Name')
    await expect(input).toHaveAccessibleDescription(nameDescription)
  },
})

export const DisabledFieldDisablesTheControl = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toBeDisabled()
  },
})

export const InvalidFieldDescribesTheControlWithTheError = meta.story({
  args: { invalid: true },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Name' })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText(nameError)).toBeVisible()
    await expect(input).toHaveAccessibleDescription(
      `${nameDescription} ${nameError}`,
    )
  },
})

export const ValidityReportsAsYouType = meta.story({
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
})

export const ErrorAppearsOnlyAfterSubmit = meta.story({
  render: (args) => <SubscribeForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(canvas.queryByText(subscribeError)).toBeNull()
    await expect(input).not.toHaveAttribute('aria-invalid')
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(await canvas.findByText(subscribeError)).toBeVisible()
  },
})

export const SubmitFocusesTheInvalidControl = meta.story({
  render: (args) => <SubscribeForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await waitFor(() => expect(input).toHaveFocus())
    await expect(input).toHaveFocus()
  },
})

export const ErrorClearsWhenTheValueChanges = meta.story({
  render: (args) => <SubscribeForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(await canvas.findByText(subscribeError)).toBeVisible()
    await userEvent.type(input, 'team@example.com')
    await expect(input).not.toHaveAttribute('aria-invalid')
    await waitFor(() => expect(canvas.queryByText(subscribeError)).toBeNull())
  },
})

export const MissingValueShowsItsOwnError = meta.story({
  render: (args) => <ConstraintErrorsForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    const error = await canvas.findByText('Enter an email.')
    await expect(canvas.queryByText('Enter a valid email address.')).toBeNull()
    await expect(error).toBeVisible()
  },
})

export const WrongTypeShowsItsOwnError = meta.story({
  render: (args) => <ConstraintErrorsForm {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'not-an-email',
    )
    const error = await canvas.findByText('Enter a valid email address.')
    await expect(canvas.queryByText('Enter an email.')).toBeNull()
    await expect(error).toBeVisible()
  },
})

export const DisabledItemCannotBeChosen = meta.story({
  render: (args) => <SizeRadioField {...args} disabledOption="Large" />,
  play: async ({ canvas, userEvent }) => {
    const large = canvas.getByRole('radio', { name: 'Large' })
    await expect(large).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(canvas.getByText('Large'))
    await expect(large).not.toBeChecked()
    await userEvent.click(canvas.getByText('Medium'))
    await expect(canvas.getByRole('radio', { name: 'Medium' })).toBeChecked()
  },
})
