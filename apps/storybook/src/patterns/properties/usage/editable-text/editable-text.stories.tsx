import { EditableText } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  editableTextArgs,
  editableTextArgTypes,
  EditableTextCanvas,
  type EditableTextControls,
  ComposedEditableText,
} from './editable-text-fixtures'

const meta = preview.type<{ args: EditableTextControls }>().meta({
  args: editableTextArgs,
  argTypes: editableTextArgTypes,
  component: metaComponent<EditableTextControls>(EditableText),
  decorators: [EditableTextCanvas],
  render: (args) => <ComposedEditableText {...args} />,
  tags: ['autodocs'],
  title: 'Patterns/Properties/EditableText',
})

export const Default = meta.story()
