import { RichTextEditor } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  fullDocument,
  RichTextEditorCanvas,
  richTextEditorControls,
} from './rich-text-editor-fixtures'

const meta = preview.meta({
  args: {
    'aria-label': 'Nota',
    blockTypeLabel: 'Tipo de bloco',
    onValueChange: fn(),
    paragraphLabel: 'Texto',
    placeholder: 'Escreva sua nota, ou digite / para escolher um bloco',
    slashMenuEmptyLabel: 'Nenhum bloco com esse nome',
    slashMenuLabel: 'Blocos',
    toolbarLabel: 'Formatação',
  },
  component: RichTextEditor,
  decorators: [RichTextEditorCanvas],
  parameters: {
    controls: richTextEditorControls,
    layout: 'padded',
  },
  tags: ['!autodocs'],
  title: 'Patterns/Rich Text Editor/States',
})

/** For a document the user may read and not change. */
export const ReadOnly = meta.story({
  args: { defaultValue: fullDocument, readOnly: true },
})
