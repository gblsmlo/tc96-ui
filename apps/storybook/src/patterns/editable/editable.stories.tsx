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
  render: (args) => (
    <Editable {...args}>
      <EditableLabel>Title</EditableLabel>
      <EditableArea>
        <EditablePreview />
        <EditableInput />
      </EditableArea>
      <EditableTrigger>Edit</EditableTrigger>
      <EditableToolbar>
        <EditableSubmit>Save</EditableSubmit>
        <EditableCancel>Cancel</EditableCancel>
      </EditableToolbar>
    </Editable>
  ),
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
