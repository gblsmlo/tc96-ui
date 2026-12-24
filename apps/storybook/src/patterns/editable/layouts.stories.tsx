import { Editable } from '@tc96/patterns'
import { fn } from 'storybook/test'
import {
  ComposedEditable,
  type ComposedEditableProps,
  EditableCanvas,
  editableArgs,
} from './editable-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ComposedEditableProps }>().meta({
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
})

/** Places Save over Cancel, for a narrow space. */
export const ToolbarStacked = meta.story({
  args: { editing: true, orientation: 'vertical' },
})
