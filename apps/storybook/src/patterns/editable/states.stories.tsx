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
  title: 'Patterns/Editable/States',
})

/** The preview shows the placeholder; the user can still start editing. */
export const Empty = meta.story({
  args: { value: '' },
})

/** The input is open with the current value; the user can save or cancel. */
export const Open = meta.story({
  args: { editing: true },
})

/** The value stays visible and cannot be edited. */
export const ReadOnly = meta.story({
  args: { readOnly: true },
})

/** The preview cannot start editing. */
export const Disabled = meta.story({
  args: { disabled: true },
})

/** The value was refused; the user corrects it in the open input. */
export const Invalid = meta.story({
  args: { editing: true, invalid: true },
})
