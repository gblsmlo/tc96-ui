import {
  Editable,
  EditableArea,
  EditableCancel,
  EditableField,
  EditableInput,
  EditableLabel,
  EditablePreview,
  EditableSubmit,
  EditableToolbar,
  EditableTrigger,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedEditable,
  type ComposedEditableProps,
  EditableCanvas,
  editableArgs,
} from './editable-fixtures'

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
  subcomponents: {
    EditableArea,
    EditableCancel,
    EditableField,
    EditableInput,
    EditableLabel,
    EditablePreview,
    EditableSubmit,
    EditableToolbar,
    EditableTrigger,
  },
  tags: ['autodocs'],
  title: 'Patterns/Editable',
})

export const Default = meta.story()
