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
      <EditableToolbar>
        <EditableSubmit>Save</EditableSubmit>
        <EditableCancel>Cancel</EditableCancel>
      </EditableToolbar>
    </Editable>
  ),
  tags: ['!autodocs'],
  title: 'Patterns/Editable/States',
})

/** The preview shows the placeholder; the user can still start editing. */
export const Empty = meta.story({
  args: { defaultValue: '' },
})

/** The input is open with the current value; the user can save or cancel. */
export const Open = meta.story({
  args: { defaultEditing: true },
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
  args: { defaultEditing: true, invalid: true },
})
