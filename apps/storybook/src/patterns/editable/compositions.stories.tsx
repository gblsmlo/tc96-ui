import { Editable, EditableField, EditableLabel } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { EditableCanvas, editableControls } from './editable-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: {
    defaultValue: 'Quarterly report',
    onCancel: fn(),
    onEdit: fn(),
    onEditingChange: fn(),
    onSubmit: fn(),
    onValueChange: fn(),
    placeholder: 'Add a title',
  },
  component: Editable,
  decorators: [EditableCanvas],
  parameters: { controls: editableControls },
  tags: ['!autodocs'],
  title: 'Patterns/Editable/Compositions',
})

/** For a value edited in place, with one field and no buttons. */
export const SingleField = meta.story({
  render: (args) => (
    <Editable {...args}>
      <EditableLabel>Title</EditableLabel>
      <EditableField />
    </Editable>
  ),
})

/** For a longer text, with a field that grows as the user writes. */
export const MultilineField = meta.story({
  args: {
    defaultValue:
      'A field that keeps a longer text, wrapping onto as many lines as the text needs instead of scrolling sideways.',
  },
  render: (args) => (
    <Editable {...args}>
      <EditableLabel>Title</EditableLabel>
      <EditableField multiline />
    </Editable>
  ),
})
