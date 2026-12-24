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
  tags: ['!autodocs'],
  title: 'Patterns/Properties/EditableText/States',
})

/** No text yet; the placeholder stands in for it. */
export const Empty = meta.story({ args: { value: '' } })

/** The text with no field to edit it. */
export const ReadOnly = meta.story({ args: { readOnly: true } })
