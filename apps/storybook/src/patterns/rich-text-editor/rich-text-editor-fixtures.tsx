import type { Decorator } from '@storybook/react-vite'
import {
  EditorTitle,
  type EditorTitleProps,
  RichTextAlignButton,
  RichTextBlockButton,
  RichTextEditor,
  type RichTextEditorProps,
  RichTextHistoryButton,
  RichTextMarkButton,
  type RichTextMention,
  RichTextToolbar,
  type RichTextValue,
  useRichTextEditor,
} from '@tc96/patterns'
import { ToolbarGroup, ToolbarSeparator } from '@tc96/primitives/toolbar'
import {
  editorTitlePtBr,
  richTextEditorPtBr,
} from '../../vocabulary/pt-br/patterns/rich-text-editor.ts'

export const sampleMentions: readonly RichTextMention[] = [
  { id: 'ana', label: 'Ana Souza' },
  { id: 'bruno', label: 'Bruno Lima' },
  { id: 'carla', label: 'Carla Dias' },
]

export const pixel =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=='

export const paragraph = (text: string) => ({
  children: [{ text }],
  type: 'p',
})

const list = (
  type: 'ol' | 'ul',
  ...items: (string | [string, RichTextValue[number]])[]
): RichTextValue[number] => ({
  children: items.map((item) => ({
    children: [
      {
        children: [{ text: typeof item === 'string' ? item : item[0] }],
        type: 'lic',
      },
      ...(typeof item === 'string' ? [] : [item[1]]),
    ],
    type: 'li',
  })),
  type,
})

export const fullDocument: RichTextValue = [
  { children: [{ text: 'Phrasal verbs de movimento' }], type: 'h2' },
  {
    children: [
      {
        text: 'Um phrasal verb junta um verbo a uma partícula e ganha um sentido que as duas palavras não têm sozinhas. Esta nota reúne os de ',
      },
      { bold: true, text: 'movimento' },
      { text: ', os mais frequentes em conversas do dia a dia, com ' },
      { italic: true, text: 'um exemplo' },
      { text: ' por verbo e a tradução ' },
      { underline: true, text: 'mais próxima' },
      { text: ' em português.' },
    ],
    type: 'p',
  },
  { children: [{ text: 'Como estudar esta nota' }], type: 'h3' },
  {
    children: [
      {
        text: 'Leia cada verbo em voz alta, cubra a tradução e tente lembrar. O que ',
      },
      { strikethrough: true, text: 'não funciona' },
      { text: ' é decorar a lista inteira de uma vez: separe em sessões de ' },
      { code: true, text: '10' },
      { text: ' cartões.' },
    ],
    type: 'p',
  },
  {
    children: [
      {
        text: 'A língua não é um conjunto de regras a memorizar, mas um hábito a cultivar.',
      },
    ],
    type: 'blockquote',
  },
  { children: [{ text: 'Verbos' }], type: 'h3' },
  list(
    'ul',
    ['get up: levantar-se', list('ol', 'I get up at six.', 'She got up late.')],
    ['go out: sair', list('ol', 'We went out for dinner.')],
    'come back: voltar',
    'run into: encontrar por acaso',
  ),
  { children: [{ text: 'Plano de revisão' }], type: 'h3' },
  list(
    'ol',
    'Hoje: ler a lista e marcar os verbos conhecidos.',
    'Amanhã: revisar só os marcados como difíceis.',
    'Em uma semana: escrever uma frase nova para cada verbo.',
  ),
  {
    children: [
      { text: 'Dúvidas vão para o fim da nota, com ' },
      { bold: true, italic: true, text: 'negrito e itálico' },
      { text: ' para destacar o que ainda falta confirmar.' },
    ],
    type: 'p',
  },
]

export const englishLabels = {
  blockLabels: {
    blockquote: 'Quote',
    h2: 'Section heading',
    h3: 'Subheading',
    ol: 'Numbered list',
    ul: 'Bulleted list',
  },
  extraBlockLabels: {
    callout: 'Callout',
    code: 'Code block',
    date: 'Today’s date',
    hr: 'Divider',
    image: 'Image',
    table: 'Table',
    todo: 'Task list',
  },
  markLabels: {
    bold: 'Bold',
    code: 'Code',
    highlight: 'Highlight',
    italic: 'Italic',
    strikethrough: 'Strikethrough',
    underline: 'Underline',
  },
  paragraphLabel: 'Text',
  slashMenuEmptyLabel: 'No block with that name',
  slashMenuLabel: 'Blocks',
  toolbarLabel: 'Formatting',
} as const

export interface RichTextEditorStoryArgs {
  content: boolean
  draggableBlocks: boolean
  floatingToolbar: boolean
  mentions: boolean
  onTitleChange?: EditorTitleProps['onChange']
  onValueChange?: RichTextEditorProps['onValueChange']
  placeholder: string
  readOnly: boolean
  title: boolean
  titleCounter: boolean
  toolbar: boolean
}

export const richTextEditorArgs: RichTextEditorStoryArgs = {
  content: false,
  draggableBlocks: false,
  floatingToolbar: true,
  mentions: false,
  placeholder: 'Escreva sua nota, ou digite / para escolher um bloco',
  readOnly: false,
  title: true,
  titleCounter: false,
  toolbar: true,
}

export const richTextEditorArgTypes = {
  mentions: { description: 'Passes three people, which adds the `@` menu.' },
  titleCounter: {
    description: 'Passes `max` and `counterFrom` to `EditorTitle`.',
  },
} as const

export const RichTextEditorCanvas: Decorator = (Story) => (
  <div className="w-2xl max-w-full">
    <Story />
  </div>
)

const features = { align: true, h1: true } as const

const documentToolbar = (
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
)

function Body({
  content,
  draggableBlocks,
  floatingToolbar,
  mentions,
  onValueChange,
  placeholder,
  readOnly,
  toolbar,
}: Readonly<RichTextEditorStoryArgs>) {
  const plugins = {
    draggableBlocks,
    mentions: mentions ? sampleMentions : undefined,
  }
  const editor = useRichTextEditor({
    ...plugins,
    blockDragLabels: richTextEditorPtBr.blockDragLabels,
    defaultValue: content ? fullDocument : undefined,
    features,
  })

  return (
    <RichTextEditor
      {...richTextEditorPtBr}
      {...plugins}
      aria-label="Nota"
      editor={editor}
      floatingToolbar={floatingToolbar}
      onValueChange={onValueChange}
      placeholder={placeholder}
      readOnly={readOnly}
      toolbar={toolbar ? documentToolbar : undefined}
    />
  )
}

export const ComposedRichTextEditor = (
  args: Readonly<RichTextEditorStoryArgs>,
) => (
  <div
    className={
      args.draggableBlocks ? 'flex flex-col gap-4 ps-10' : 'flex flex-col gap-4'
    }
  >
    {args.title ? (
      <EditorTitle
        {...editorTitlePtBr}
        counterFrom={args.titleCounter ? 0 : undefined}
        defaultValue={args.content ? 'Phrasal verbs de movimento' : undefined}
        emptyLabel="Nota sem título"
        key={`${args.content}`}
        max={args.titleCounter ? 80 : undefined}
        onChange={args.onTitleChange}
      />
    ) : null}
    <Body
      key={[args.content, args.draggableBlocks, args.mentions].join()}
      {...args}
    />
  </div>
)
