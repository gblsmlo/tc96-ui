import { Checkbox } from '@tc96/primitives/checkbox'
import { expect, fireEvent, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { hasForcedColorsOutline } from '../../test-utils/forced-colors.ts'
import {
  CheckboxBeforeNeighbour,
  CheckboxForm,
  CheckboxInField,
  type CheckboxStoryArgs,
  checkboxArgs,
  checkboxLabel,
  LabeledCheckbox,
} from './checkbox-fixtures.tsx'

const meta = preview.type<{ args: CheckboxStoryArgs }>().meta({
  title: 'Primitives/Checkbox/Behaviors',
  component: Checkbox,
  tags: ['!autodocs'],
  args: { ...checkboxArgs, onCheckedChange: fn() },
  argTypes: { render: { control: false } },
  render: (args) => <LabeledCheckbox {...args} />,
})

export const TogglesOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: checkboxLabel })
    await userEvent.click(checkbox)
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(checkbox).toBeChecked()
    await userEvent.click(checkbox)
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      false,
      expect.anything(),
    )
    await expect(checkbox).not.toBeChecked()
  },
})

export const TogglesOnLabelClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(checkboxLabel))
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(
      canvas.getByRole('checkbox', { name: checkboxLabel }),
    ).toBeChecked()
  },
})

export const TogglesOnSpace = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: checkboxLabel })
    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(checkbox).toBeChecked()
    await userEvent.keyboard(' ')
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      false,
      expect.anything(),
    )
    await expect(checkbox).not.toBeChecked()
  },
})

export const OnlyTheFocusedHasAnOutlineInForcedColors = meta.story({
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: checkboxLabel })
    await expect(hasForcedColorsOutline(checkbox)).toBe(false)
    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await expect(hasForcedColorsOutline(checkbox)).toBe(true)
  },
})

export const IndeterminateStaysMixedOnClick = meta.story({
  args: { indeterminate: true },
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: checkboxLabel })
    await userEvent.click(checkbox)
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(checkbox).toBePartiallyChecked()
  },
})

export const DisabledIgnoresClicks = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const checkbox = canvas.getByRole('checkbox', { name: checkboxLabel })
    await expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(checkbox)
    fireEvent.click(canvas.getByText(checkboxLabel))
    await expect(args.onCheckedChange).not.toHaveBeenCalled()
    await expect(checkbox).not.toBeChecked()
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <CheckboxBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const ReadOnlyIgnoresClickAndSpace = meta.story({
  args: { defaultChecked: true, readOnly: true },
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: checkboxLabel })
    await expect(checkbox).toHaveAttribute('aria-readonly', 'true')
    await userEvent.click(checkbox)
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onCheckedChange).not.toHaveBeenCalled()
    await expect(checkbox).toBeChecked()
  },
})

export const RequiredShowsErrorOnSubmit = meta.story({
  args: { required: true, onSubmit: fn() },
  render: ({ description: _description, onSubmit, ...args }) => (
    <CheckboxForm onSubmit={onSubmit}>
      <CheckboxInField {...args} />
    </CheckboxForm>
  ),
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: checkboxLabel })
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(checkbox).toBeInvalid()
    await expect(checkbox).toHaveAccessibleDescription(
      expect.stringContaining('Check the box to continue.'),
    )
  },
})

export const CheckingClearsTheRequiredError = meta.story({
  args: { required: true, onSubmit: fn() },
  render: ({ description: _description, onSubmit, ...args }) => (
    <CheckboxForm onSubmit={onSubmit}>
      <CheckboxInField {...args} />
    </CheckboxForm>
  ),
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: checkboxLabel })
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(checkbox).toBeInvalid()
    await userEvent.click(checkbox)
    await expect(checkbox).not.toBeInvalid()
  },
})

export const RequiredBlocksSubmitUntilChecked = meta.story({
  args: { required: true, onSubmit: fn() },
  render: ({ description: _description, onSubmit, ...args }) => (
    <CheckboxForm onSubmit={onSubmit}>
      <CheckboxInField {...args} />
    </CheckboxForm>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const submit = canvas.getByRole('button', { name: 'Submit' })
    await userEvent.click(submit)
    await expect(args.onSubmit).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('checkbox', { name: checkboxLabel }))
    await userEvent.click(submit)
    await expect(args.onSubmit).toHaveBeenCalledOnce()
  },
})

export const SubmitsCheckedAndUncheckedValues = meta.story({
  args: { uncheckedValue: 'no', value: 'yes', onSubmit: fn() },
  render: ({ onSubmit, ...args }) => (
    <CheckboxForm onSubmit={onSubmit}>
      <LabeledCheckbox {...args} />
    </CheckboxForm>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const submit = canvas.getByRole('button', { name: 'Submit' })
    await userEvent.click(submit)
    await expect(args.onSubmit).toHaveBeenLastCalledWith({ updates: 'no' })
    await userEvent.click(canvas.getByRole('checkbox', { name: checkboxLabel }))
    await userEvent.click(submit)
    await expect(args.onSubmit).toHaveBeenLastCalledWith({ updates: 'yes' })
  },
})

export const EnterSubmitsFormWithoutToggling = meta.story({
  args: { onSubmit: fn() },
  render: ({ onSubmit, ...args }) => (
    <CheckboxForm onSubmit={onSubmit}>
      <LabeledCheckbox {...args} />
    </CheckboxForm>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: checkboxLabel })
    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(checkbox).not.toBeChecked()
  },
})
