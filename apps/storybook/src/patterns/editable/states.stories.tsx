import type { Meta, StoryObj } from '@storybook/react-vite'
import { Editable } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ComposedEditable,
  type ComposedEditableProps,
  EditableCanvas,
  editableArgs,
} from './editable-fixtures'

const meta = {
  args: {
    ...editableArgs,
    onCancel: fn(),
    onEdit: fn(),
    onEditingChange: fn(),
    onSubmit: fn(),
    onValueChange: fn(),
  },
  component: Editable,
  decorators: [EditableCanvas],
  render: (args) => <ComposedEditable {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Editable/States',
} satisfies Meta<ComposedEditableProps>

export default meta

type Story = StoryObj<ComposedEditableProps>

/** The preview shows the placeholder; the user can still start editing. */
export const Empty: Story = {
  args: { value: '' },
}

/** The input is open with the current value; the user can save or cancel. */
export const Editing: Story = {
  args: { editing: true },
}

/** The label shows that a value is required. */
export const Required: Story = {
  args: { required: true },
}

/** The value stays visible and cannot be edited. */
export const ReadOnly: Story = {
  args: { readOnly: true },
}

/** The preview cannot start editing. */
export const Disabled: Story = {
  args: { disabled: true },
}

/** The field is marked invalid. */
export const Invalid: Story = {
  args: { invalid: true },
}
