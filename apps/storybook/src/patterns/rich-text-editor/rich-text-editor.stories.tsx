import {
  EditorTitle,
  RichTextAlignButton,
  RichTextBlockButton,
  RichTextEditor,
  RichTextHistoryButton,
  RichTextMarkButton,
  RichTextToolbar,
} from '@tc96/patterns'
import { ToolbarGroup, ToolbarSeparator } from '@tc96/primitives/toolbar'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { richTextEditorPtBr } from './fixtures/rich-text-editor-texts.ts'
import {
  RichTextEditorCanvas,
  richTextEditorControls,
} from './rich-text-editor-fixtures'

const meta = preview.meta({
  args: {
    'aria-label': 'Nota',
    blockLabels: richTextEditorPtBr.blockLabels,
    blockTypeLabel: 'Tipo de bloco',
    contentLabels: richTextEditorPtBr.contentLabels,
    extraBlockLabels: richTextEditorPtBr.extraBlockLabels,
    features: { align: true, h1: true },
    linkLabels: richTextEditorPtBr.linkLabels,
    markLabels: richTextEditorPtBr.markLabels,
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
  render: (args) => (
    <div className="flex flex-col gap-4">
      <EditorTitle emptyLabel="Nota sem título" label="Título" />
      <RichTextEditor
        {...args}
        toolbar={
          <RichTextToolbar aria-label="Formatação do documento">
            <ToolbarGroup>
              <RichTextHistoryButton action="undo" label="Desfazer" />
              <RichTextHistoryButton action="redo" label="Refazer" />
            </ToolbarGroup>
            <ToolbarSeparator orientation="vertical" />
            <ToolbarGroup>
              <RichTextBlockButton block="h1" label="Título 1" />
              <RichTextMarkButton label="Negrito" mark="bold" />
              <RichTextAlignButton alignment="center" label="Centralizar" />
            </ToolbarGroup>
          </RichTextToolbar>
        }
      />
    </div>
  ),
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
