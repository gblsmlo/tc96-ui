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
  title: 'Patterns/Editable/Compositions',
})

/** For a value edited in place, with one field and no buttons. */
export const SingleField = meta.story({ args: { field: true } })

/** For a longer text, with a field that grows as the user writes. */
export const MultilineField = meta.story({
  args: {
    field: true,
    multiline: true,
    value:
      'A field that keeps a longer text, wrapping onto as many lines as the text needs instead of scrolling sideways.',
  },
})
