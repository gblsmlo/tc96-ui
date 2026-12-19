import type { Meta, StoryObj } from '@storybook/react-vite'
import { Editable, EditableField, EditableLabel } from '@tc96/patterns'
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
  title: 'Patterns/Editable/Layouts',
} satisfies Meta<ComposedEditableProps>

export default meta

type Story = StoryObj<ComposedEditableProps>

/** Leaves the Edit button off; the preview still starts editing. */
export const WithoutTrigger: Story = {
  args: { trigger: false },
}

/** Leaves Save and Cancel off while the input is open. */
export const WithoutToolbar: Story = {
  args: { editing: true, toolbar: false },
}

/** Grows the input with its text while editing. */
export const Autosize: Story = {
  args: { autosize: true },
}

/** Places Save and Cancel in a column beside the input. */
export const ToolbarOnTheSide: Story = {
  args: { editing: true, orientation: 'vertical' },
}

/** Replaces the preview and the toolbar with one field that stays mounted. */
export const Field: Story = {
  args: { field: true },
}

/** Lets the field wrap onto more than one line. */
export const MultilineField: Story = {
  args: {
    field: true,
    multiline: true,
    value:
      'A field that keeps a longer text, wrapping onto as many lines as the text needs instead of scrolling sideways.',
  },
}

/** Treats a placeholder value as empty when the field takes focus. */
export const FieldWithEmptyValue: Story = {
  render: () => (
    <Editable defaultValue="Untitled document" placeholder="Untitled document">
      <EditableLabel className="sr-only">Document title</EditableLabel>
      <EditableField emptyValue="Untitled document" />
    </Editable>
  ),
}
