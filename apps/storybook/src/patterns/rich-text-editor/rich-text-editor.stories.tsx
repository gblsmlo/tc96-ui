import {
  EditorTitle,
  RichTextAlignButton,
  RichTextBlockButton,
  RichTextEditor,
  RichTextHistoryButton,
  RichTextMarkButton,
  RichTextToolbar,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedRichTextEditor,
  richTextEditorArgs,
  richTextEditorArgTypes,
  RichTextEditorCanvas,
  type RichTextEditorStoryArgs,
} from './rich-text-editor-fixtures'

const meta = preview.type<{ args: RichTextEditorStoryArgs }>().meta({
  args: { ...richTextEditorArgs, onTitleChange: fn(), onValueChange: fn() },
  argTypes: richTextEditorArgTypes,
  component: metaComponent<RichTextEditorStoryArgs>(RichTextEditor),
  decorators: [RichTextEditorCanvas],
  parameters: {
    controls: { exclude: ['onTitleChange', 'onValueChange'] },
    layout: 'padded',
  },
  render: (args) => <ComposedRichTextEditor {...args} />,
  subcomponents: {
    EditorTitle,
    RichTextAlignButton,
    RichTextBlockButton,
    RichTextHistoryButton,
    RichTextMarkButton,
    RichTextToolbar,
  },
  tags: ['autodocs'],
  title: 'Patterns/Rich Text Editor',
})

export const Default = meta.story()
