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
  title: 'Patterns/Properties/EditableText/Sizes',
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })

export const ExtraLarge = meta.story({ args: { size: 'xl' } })
