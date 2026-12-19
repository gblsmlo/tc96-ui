import type { Meta, StoryObj } from '@storybook/react-vite'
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

const meta = {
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
  decorators: [
    (Story) => (
      <div className="w-sm max-w-full">
        <Story />
      </div>
    ),
  ],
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
} satisfies Meta<typeof Editable>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
