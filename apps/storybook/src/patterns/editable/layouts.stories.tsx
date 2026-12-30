import {
  Editable,
  EditableArea,
  EditableCancel,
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
      <EditableToolbar orientation="vertical">
        <EditableSubmit>Save</EditableSubmit>
        <EditableCancel>Cancel</EditableCancel>
      </EditableToolbar>
    </Editable>
  ),
  tags: ['!autodocs'],
  title: 'Patterns/Editable/Layouts',
})

/** Places Save over Cancel, for a narrow space. */
export const ToolbarStacked = meta.story({ args: { defaultEditing: true } })
