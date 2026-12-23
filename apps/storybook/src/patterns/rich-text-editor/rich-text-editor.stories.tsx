import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import {
  richTextElementTypes,
  richTextHasNodeId,
  richTextStats,
} from '@tc96/core/helpers/rich-text'
import {
  addTableRow,
  defaultMaxListDepth,
  EditorTitle,
  type EditorTitleProps,
  RICH_TEXT_ELEMENTS,
  RichTextAlignButton,
  RichTextBlockButton,
  RichTextEditor,
  type RichTextEditorHandle,
  type RichTextEditorInstance,
  RichTextHistoryButton,
  RichTextMarkButton,
  RichTextToolbar,
  type RichTextValue,
  toggleTableHeaderRow,
  useRichTextEditor,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { ToolbarGroup, ToolbarSeparator } from '@tc96/primitives/toolbar'
import { RangeApi } from 'platejs'
import { useEditorSelector } from 'platejs/react'
import { useRef } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  expectCaretAtStart,
  extendSelectionBackward,
  findFloatingToolbar,
  placeCaretAtEnd,
  pressFloatingButton,
  queryFloatingToolbar,
  richTextTyping,
  typedText,
} from '../../test-utils/rich-text-typing.ts'
import {
  clearStored,
  paragraph as richParagraph,
  text,
  UsageDocument,
  usageParameters,
} from '../../test-utils/usage-kit.tsx'
import {
  type CampaignBrief,
  CampaignBriefEditor,
  type CampaignBriefEditorProps,
} from './fixtures/campaign-brief.tsx'
import { RichTextEditorCanvas } from './rich-text-editor-canvas.tsx'
import { richTextEditorControlArgs } from './rich-text-editor-controls.ts'
import {
  englishLabels,
  everyNode,
  fullDocument,
  paragraph,
  pixel,
  sampleMentions,
} from './rich-text-editor-data.ts'
import { ComposedRichTextEditor } from './rich-text-editor-layouts.tsx'
import {
  dragSelection,
  expectVocabulary,
  findSlashMenu,
  focusEditor,
  lastValue,
  markPlay,
  maxListNesting,
  optionNames,
  querySlashMenu,
  selectionOf,
  shortcutPlay,
  startTyping,
  valuesOf,
} from './rich-text-editor-plays.ts'
import {
  editorTitlePtBr,
  richTextEditorPtBr,
} from '../../vocabulary/pt-br/patterns/rich-text-editor.ts'

const articleKey = 'tc96:usage:blog'
const tasksKey = 'tc96:usage:tasks'
const notesKey = 'tc96:usage:other'

const article = [
  {
    children: [text('Por que começamos pelos patterns')],
    type: 'h2',
  },
  richParagraph(
    text('Um design system só ajuda quando '),
    text('cada tela o usa do mesmo jeito', { bold: true }),
    text('. Por isso o '),
    {
      children: [text('guia de composição')],
      type: 'a',
      url: 'https://example.com/guia',
    },
    text(' vem antes de qualquer componente novo.'),
  ),
  {
    children: [
      richParagraph(text('Decidimos pouco, mas decidimos por escrito.')),
    ],
    type: 'blockquote',
  },
  { children: [text('Como medimos')], type: 'h3' },
  {
    children: [
      {
        children: [
          { children: [text('Tempo para montar uma tela nova')], type: 'lic' },
        ],
        type: 'li',
      },
      {
        children: [
          { children: [text('Quantas telas fogem do padrão')], type: 'lic' },
        ],
        type: 'li',
      },
    ],
    type: 'ul',
  },
  { children: [text('const tela = compor(pattern)')], type: 'code_block' },
] as unknown as RichTextValue

const todo = (label: string, checked = false) => ({
  checked,
  children: [text(label)],
  type: 'action_item',
})

const tasks = [
  { children: [text('Sprint 42')], type: 'h2' },
  richParagraph(
    text('Entrega prevista para '),
    { children: [{ text: '' }], date: '2026-10-16', type: 'date' },
    text('.'),
  ),
  todo('Revisar o layout do painel de tarefas', true),
  todo('Ligar o filtro por responsável'),
  todo('Escrever os testes de interação'),
  richParagraph(text('Dúvidas com ')),
] as unknown as RichTextValue

const tableCell = (label: string, type: 'td' | 'th' = 'td') => ({
  children: [richParagraph(text(label))],
  type,
})

const meetingNotes = [
  {
    children: [richParagraph(text('Decidimos manter o Plate e a UI do COSS.'))],
    icon: '📌',
    type: 'callout',
  },
  { children: [text('Quem faz o quê')], type: 'h2' },
  {
    children: [
      {
        children: [tableCell('Pessoa', 'th'), tableCell('Próximo passo', 'th')],
        type: 'tr',
      },
      {
        children: [tableCell('Ana'), tableCell('Publicar o guia')],
        type: 'tr',
      },
      {
        children: [tableCell('Bruno'), tableCell('Revisar os tokens')],
        type: 'tr',
      },
    ],
    type: 'table',
  },
  { children: [{ text: '' }], type: 'hr' },
  { children: [text('bun run check')], type: 'code_block' },
  richParagraph(text('Próxima reunião')),
] as unknown as RichTextValue

const storageKey = 'tc96:usage:campaign-brief'

const section = (heading: string, block: unknown = richParagraph(text(''))) => [
  { children: [text(heading)], type: 'h2' },
  block,
]

const trackingUrl = (source: string) =>
  `https://example.com/agendar?utm_source=${source}&utm_campaign=outubro`

const trackingLink = (source: string) => ({
  children: [
    {
      children: [
        text(''),
        {
          children: [text(trackingUrl(source))],
          type: 'a',
          url: trackingUrl(source),
        },
        text(''),
      ],
      type: 'lic',
    },
  ],
  type: 'li',
})

const template: CampaignBrief = {
  body: [
    ...section('Audiência-alvo'),
    ...section('Mensagem'),
    ...section('Tom de voz'),
    ...section('Nota de planejamento'),
    ...section('URLs de rastreamento'),
    ...section('Leituras de aquisição'),
  ] as unknown as RichTextValue,
  description: null,
  expectedTarget: null,
  primaryObjective: null,
  secondaryObjective: null,
  title: '',
}

const filled: CampaignBrief = {
  body: [
    ...section(
      'Audiência-alvo',
      richParagraph(
        text(
          'Pessoas de 30 a 55 anos da região que já pesquisaram o serviço e ainda não marcaram uma consulta.',
        ),
      ),
    ),
    ...section(
      'Mensagem',
      richParagraph(
        text('Atendimento de perto, com horário que cabe na sua rotina.'),
      ),
    ),
    ...section(
      'Tom de voz',
      richParagraph(text('Acolhedor e direto, sem jargão técnico.')),
    ),
    ...section(
      'Nota de planejamento',
      richParagraph(
        text(
          'Começar pelo Instagram e medir as conversas no WhatsApp antes de ampliar o orçamento.',
        ),
      ),
    ),
    ...section('URLs de rastreamento', {
      children: [trackingLink('instagram'), trackingLink('whatsapp')],
      type: 'ul',
    }),
    ...section(
      'Leituras de aquisição',
      richParagraph(
        text(
          'Custo por conversa abaixo de R$ 15 na primeira semana; acima de R$ 25, revisar o público.',
        ),
      ),
    ),
  ] as unknown as RichTextValue,
  description: 'Campanha de outubro para trazer contatos novos.',
  expectedTarget: 'whatsapp-conversation',
  primaryObjective: 'new-appointments',
  secondaryObjective: 'referrals',
  title: 'Outubro · Novas consultas',
}

type TitleStory = StoryObj<typeof EditorTitle>
type UsageStory = StoryObj<typeof UsageDocument>
type CampaignStory = StoryObj<typeof CampaignBriefEditor>

const titleArgs = {
  emptyLabel: 'Nota sem título',
  onArrowDownAtEnd: fn(),
  onChange: fn(),
  onEnter: fn(),
}

const titleKeys = [
  'autoFocus',
  'counterFrom',
  'defaultValue',
  'emptyLabel',
  'max',
  'onArrowDownAtEnd',
  'onChange',
  'onEnter',
] as const

const TitleSurface = (args: EditorTitleProps) => (
  <EditorTitle
    {...editorTitlePtBr}
    {...(Object.fromEntries(
      titleKeys.filter((key) => key in args).map((key) => [key, args[key]]),
    ) as unknown as EditorTitleProps)}
  />
)

const meta = {
  args: {
    ...richTextEditorPtBr,
    'aria-label': 'Nota',
    onExitStart: fn(),
    onValueChange: fn(),
    placeholder: 'Escreva sua nota, ou digite / para escolher um bloco',
  },
  component: RichTextEditor,
  decorators: [RichTextEditorCanvas],
  parameters: { layout: 'padded' },
  subcomponents: {
    EditorTitle,
    RichTextAlignButton,
    RichTextBlockButton,
    RichTextHistoryButton,
    RichTextMarkButton,
    RichTextToolbar,
  },
  title: 'Patterns/Rich Text Editor',
} satisfies Meta<typeof RichTextEditor>

export default meta

type Story = StoryObj<typeof meta>

const campaignBriefStory = {
  args: { initial: template, storageKey },
  beforeEach: () => clearStored(storageKey),
  parameters: usageParameters,
  render: (args: CampaignBriefEditorProps) => (
    <div className="w-3xl max-w-full">
      <CampaignBriefEditor {...args} />
    </div>
  ),
} satisfies CampaignStory

export const Default: Story = {
  render: function Default({ onValueChange, placeholder }) {
    const editor = useRichTextEditor({ features })
    return (
      <div className="flex flex-col gap-4">
        <EditorTitle
          {...editorTitlePtBr}
          emptyLabel="Nota sem título"
          label="Título"
        />
        <RichTextEditor
          {...richTextEditorPtBr}
          aria-label="Nota"
          editor={editor}
          onValueChange={onValueChange}
          placeholder={placeholder}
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
    )
  },
}

export const WithContent: Story = {
  render: () => (
    <ComposedRichTextEditor {...richTextEditorControlArgs} content />
  ),
}

export const TitleCounter: Story = {
  render: () => (
    <ComposedRichTextEditor {...richTextEditorControlArgs} titleCounter />
  ),
}

export const WithoutTitle: Story = {
  render: () => (
    <ComposedRichTextEditor {...richTextEditorControlArgs} title={false} />
  ),
}

export const DraggableBlocks: Story = {
  render: () => (
    <ComposedRichTextEditor
      {...richTextEditorControlArgs}
      content
      draggableBlocks
    />
  ),
}

export const NarrowColumn: Story = {
  render: () => (
    <div className="max-w-xs">
      <ComposedRichTextEditor
        {...richTextEditorControlArgs}
        content
        title={false}
      />
    </div>
  ),
}

const textOf = (node: unknown): string => {
  const { children, text } = node as { children?: unknown[]; text?: string }
  return text ?? (children ?? []).map(textOf).join('')
}

export const PlaceholderShowsUntilTyping: Story = {
  tags: ['!dev', '!autodocs'],
  args: { autoFocus: true },
  play: async ({ args, canvasElement }) => {
    const editor = within(canvasElement).getByRole('textbox', { name: 'Nota' })
    await waitFor(() => expect(editor).toHaveFocus())
    await expect(editor).toHaveAttribute(
      'aria-placeholder',
      'Escreva sua nota, ou digite / para escolher um bloco',
    )
    const placeholder = editor.querySelector('[data-slate-placeholder]')
    await expect(placeholder).toHaveAttribute('aria-hidden', 'true')
    await expect(placeholder).toBeVisible()
    await expect(typedText(editor)).toBe('')
    await expect(queryFloatingToolbar()).toBeNull()

    await startTyping(canvasElement, 'Olá')
    await expect(editor.querySelector('[data-slate-placeholder]')).toBeNull()
    await expect(queryFloatingToolbar()).toBeNull()
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const PlaceholderKeepsFullOpacity: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const editor = within(canvasElement).getByRole('textbox', { name: 'Nota' })
    const placeholder = editor.querySelector('[data-slate-placeholder]')

    await expect(placeholder).toBeVisible()
    await expect(getComputedStyle(placeholder as Element).opacity).toBe('1')
  },
}

export const RendersEveryElementAndMark: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: everyNode },
  play: async ({ canvasElement }) => {
    const editor = within(canvasElement).getByRole('textbox', { name: 'Nota' })

    await expect(editor.querySelector('[data-slate-placeholder]')).toBeNull()
    await expect(editor.querySelector('h2')).toHaveTextContent('Título da nota')
    await expect(editor.querySelector('h3')).toHaveTextContent('Uma seção')
    await expect(editor.querySelector('blockquote')).toHaveTextContent(
      'Uma citação.',
    )
    await expect(editor.querySelector('ul > li ol > li')).toHaveTextContent(
      'Aninhado',
    )
    for (const [tag, text] of [
      ['strong', 'negrito'],
      ['em', 'itálico'],
      ['u', 'sublinhado'],
      ['s', 'tachado'],
      ['code', 'código'],
    ] as const) {
      await expect(editor.querySelector(tag)).toHaveTextContent(text)
    }
  },
}

export const RendersAFullDocument: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: fullDocument },
  play: async ({ canvasElement }) => {
    const editor = within(canvasElement).getByRole('textbox', { name: 'Nota' })
    await expect(editor.querySelectorAll('h2')).toHaveLength(1)
    await expect(editor.querySelectorAll('h3')).toHaveLength(3)
    await expect(editor.querySelectorAll('blockquote')).toHaveLength(1)
    await expect(editor.querySelectorAll('ul > li')).toHaveLength(4)
    await expect(editor.querySelectorAll('ul > li > ol > li')).toHaveLength(3)
    await expect(editor.querySelectorAll(':scope > ol > li')).toHaveLength(3)
    for (const tag of ['strong', 'em', 'u', 's', 'code'] as const) {
      await expect(editor.querySelector(tag)).not.toBeNull()
    }
    await expect(
      editor.querySelector('strong > em, em > strong'),
    ).not.toBeNull()
  },
}

export const DefaultValueIsNotEmitted: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: everyNode },
  play: async ({ args }) => {
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
}

export const EditableHasNoBoxOfItsOwn: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: everyNode },
  play: async ({ canvasElement }) => {
    const editor = within(canvasElement).getByRole('textbox', { name: 'Nota' })
    const style = getComputedStyle(editor)
    await expect(style.borderWidth).toBe('0px')
    await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)')
  },
}

export const LabelsCanBeReplaced: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    'aria-label': 'Note',
    ...englishLabels,
    placeholder: 'Write your note, or type / to pick a block',
  },
  play: async ({ canvasElement }) => {
    const { startTyping: startTypingNote } = richTextTyping('Note')
    const editor = await startTypingNote(canvasElement, 'Some text')
    await userEvent.keyboard('{Enter}/')
    const listbox = await screen.findByRole('listbox', { name: 'Blocks' })
    await expect(optionNames(listbox)).toEqual([
      'Text',
      'Section heading',
      'Subheading',
      'Quote',
      'Bulleted list',
      'Numbered list',
      'Task list',
      'Callout',
      'Code block',
      'Divider',
      'Today’s date',
      'Table',
    ])
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryByRole('listbox', { name: 'Blocks' })).toBeNull(),
    )

    await extendSelectionBackward(editor, '/'.length)
    const toolbar = await screen.findByRole('toolbar', { name: 'Formatting' })
    await waitFor(() =>
      expect(
        within(toolbar).getByRole('button', { name: 'Bold' }),
      ).toBeVisible(),
    )
    await expect(
      within(toolbar).getByRole('button', { name: 'Section heading' }),
    ).toBeInTheDocument()
  },
}

export const PastedHtmlMapsToVocabulary: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await focusEditor(canvasElement)
    const html =
      '<h1>One</h1><h4>Four</h4><h6>Six</h6>' +
      '<table><tr><td>a</td><td>b</td></tr></table>' +
      '<img src="x.png" alt="figure"><p>end</p>'
    const data = new DataTransfer()
    data.setData('text/html', html)
    data.setData('text/plain', 'One Four Six a b end')

    editor.dispatchEvent(
      new InputEvent('beforeinput', {
        bubbles: true,
        cancelable: true,
        dataTransfer: data,
        inputType: 'insertFromPaste',
      }),
    )

    await waitFor(() => expect(args.onValueChange).toHaveBeenCalled())
    const value = lastValue(args.onValueChange)
    await expect(
      value.map((node) => [(node as { type: string }).type, textOf(node)]),
    ).toEqual([
      ['h2', 'One'],
      ['h3', 'Four'],
      ['h3', 'Six'],
      ['table', 'ab'],
      ['p', 'end'],
    ])
    await expect(
      richTextElementTypes(value).filter(
        (type) => !(RICH_TEXT_ELEMENTS as readonly string[]).includes(type),
      ),
    ).toEqual([])
    await expect(richTextHasNodeId(value)).toBe(false)
  },
}

export const ToolbarTogglesBold: Story = {
  tags: ['!dev', '!autodocs'],
  play: markPlay('bold'),
}

export const ToolbarTogglesItalic: Story = {
  tags: ['!dev', '!autodocs'],
  play: markPlay('italic'),
}

export const ToolbarTogglesUnderline: Story = {
  tags: ['!dev', '!autodocs'],
  play: markPlay('underline'),
}

export const ToolbarTogglesStrikethrough: Story = {
  tags: ['!dev', '!autodocs'],
  play: markPlay('strikethrough'),
}

export const ToolbarTogglesCode: Story = {
  tags: ['!dev', '!autodocs'],
  play: markPlay('code'),
}

export const ToolbarTogglesHighlight: Story = {
  tags: ['!dev', '!autodocs'],
  play: markPlay('highlight'),
}

export const ShortcutMakesHeading: Story = {
  tags: ['!dev', '!autodocs'],
  play: shortcutPlay('h2'),
}

export const ShortcutMakesSubheading: Story = {
  tags: ['!dev', '!autodocs'],
  play: shortcutPlay('h3'),
}

export const ShortcutMakesBlockquote: Story = {
  tags: ['!dev', '!autodocs'],
  play: shortcutPlay('blockquote'),
}

export const ShortcutMakesBulletedList: Story = {
  tags: ['!dev', '!autodocs'],
  play: shortcutPlay('ul'),
}

export const ShortcutMakesNumberedList: Story = {
  tags: ['!dev', '!autodocs'],
  play: shortcutPlay('ol'),
}

export const NestedListsStopAtTheCap: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const levels = ['um', 'dois', 'três', 'quatro', 'cinco']
    const editor = await startTyping(canvasElement, '- um', 'um')
    await waitFor(() =>
      expect(editor.querySelector('ul > li')).toHaveTextContent('um'),
    )

    for (const [index, text] of levels.slice(1).entries()) {
      await userEvent.keyboard(`{Enter}${text}`)
      await waitFor(() => expect(editor).toHaveTextContent(text))
      await userEvent.tab()
      if (index < defaultMaxListDepth - 1) {
        await waitFor(() => expect(editor).toHaveFocus())
      }
    }

    await expect(editor).not.toHaveFocus()
    const value = lastValue(args.onValueChange)
    await expect(maxListNesting(value)).toBe(defaultMaxListDepth)
    await expectVocabulary(value)
  },
}

export const TabLeavesAList: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, '- item', 'item')
    await waitFor(() =>
      expect(editor.querySelector('ul > li')).toHaveTextContent('item'),
    )
    await waitFor(() => expect(editor).toHaveFocus())

    await userEvent.tab()
    await expect(editor).not.toHaveFocus()
    await expect(editor.querySelectorAll('ul')).toHaveLength(1)
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const SingleLevelListsDoNotNest: Story = {
  tags: ['!dev', '!autodocs'],
  args: { maxListDepth: 1 },
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, '- um', 'um')
    await userEvent.keyboard('{Enter}dois')
    await waitFor(() => expect(editor).toHaveTextContent('dois'))
    await userEvent.tab()
    await expect(editor).not.toHaveFocus()
    await expect(maxListNesting(lastValue(args.onValueChange))).toBe(1)
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const ToolbarOpensOnSelection: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Uma frase para marcar')
    await expect(queryFloatingToolbar()).toBeNull()

    const text = await dragSelection(editor, 4, 10)
    await waitFor(() => expect(selectionOf(editor)?.toString()).toBe('frase '))

    const toolbar = await findFloatingToolbar()
    await expect(editor).toHaveFocus()
    await expect(toolbar.closest('[data-slot=popover-popup]')).toHaveAttribute(
      'role',
      'presentation',
    )
    const selectionRect = selectionOf(editor)
      ?.getRangeAt(0)
      .getBoundingClientRect()
    const toolbarRect = toolbar.getBoundingClientRect()
    await expect(selectionRect).toBeDefined()
    await expect(
      toolbarRect.bottom <= (selectionRect?.top ?? 0) ||
        toolbarRect.top >= (selectionRect?.bottom ?? 0),
    ).toBe(true)

    const bold = await pressFloatingButton('Negrito')
    await waitFor(() => expect(bold).toHaveAttribute('aria-pressed', 'true'))
    await expect(editor).toHaveFocus()
    await expect(selectionOf(editor)?.toString()).toBe('frase ')
    await waitFor(() =>
      expect(editor.querySelector('strong')).toHaveTextContent('frase'),
    )

    const heading = await pressFloatingButton('Título de seção')
    await waitFor(() => expect(heading).toHaveAttribute('aria-pressed', 'true'))
    await waitFor(() =>
      expect(editor.querySelector('h2')).toHaveTextContent('Uma frase'),
    )
    const list = await pressFloatingButton('Lista com marcadores')
    await waitFor(() => expect(list).toHaveAttribute('aria-pressed', 'true'))
    await waitFor(() =>
      expect(editor.querySelector('ul > li')).toHaveTextContent('Uma frase'),
    )
    await expect(editor.querySelector('h2')).toBeNull()

    await userEvent.click(text)
    await waitFor(() => expect(queryFloatingToolbar()).toBeNull())
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const ToolbarBlockTypeSelectChangesTheBlock: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Uma frase para marcar')
    await dragSelection(editor, 4, 10)

    const toolbar = await findFloatingToolbar()
    const trigger = within(toolbar).getByRole('combobox', {
      name: 'Tipo de bloco',
    })
    await expect(trigger).toHaveTextContent('Texto')

    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole('option', { name: 'Título de seção' }),
    )
    await waitFor(() =>
      expect(editor.querySelector('h2')).toHaveTextContent('Uma frase'),
    )
    await expect(queryFloatingToolbar()).not.toBeNull()
    await waitFor(() => expect(editor).toHaveFocus())
    await expect(trigger).toHaveTextContent('Título de seção')

    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('option', { name: 'Texto' }))
    await waitFor(() => expect(editor.querySelector('h2')).toBeNull())
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const ToolbarLinkAppliesTheAddress: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Uma frase para marcar')
    await dragSelection(editor, 4, 9)

    const toolbar = await findFloatingToolbar()
    await userEvent.click(within(toolbar).getByRole('button', { name: 'Link' }))
    const input = await screen.findByRole('textbox', {
      name: 'Endereço do link',
    })
    await userEvent.type(input, 'https://example.com{Enter}')

    await waitFor(() =>
      expect(editor.querySelector('a')).toHaveAttribute(
        'href',
        'https://example.com',
      ),
    )
    await waitFor(() => expect(editor).toHaveFocus())
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const ToolbarReachableByKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Uma leve')
    await extendSelectionBackward(editor, 'leve'.length)
    const toolbar = await findFloatingToolbar()
    const blockType = within(toolbar).getByRole('combobox', {
      name: 'Tipo de bloco',
    })
    const bold = within(toolbar).getByRole('button', { name: 'Negrito' })
    const italic = within(toolbar).getByRole('button', { name: 'Itálico' })
    await expect(editor).toHaveFocus()

    await userEvent.keyboard('{Alt>}{F10}{/Alt}')
    await expect(blockType).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    await expect(bold).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    await expect(italic).toHaveFocus()

    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(editor.querySelector('em')).toHaveTextContent('leve'),
    )
    await waitFor(() => expect(editor).toHaveFocus())
    await expect(selectionOf(editor)?.toString()).toBe('leve')
    await waitFor(() => expect(italic).toHaveAttribute('aria-pressed', 'true'))

    await userEvent.keyboard('{Alt>}{F10}{/Alt}')
    await expect(blockType).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(editor).toHaveFocus())
    await expect(selectionOf(editor)?.toString()).toBe('leve')
    await waitFor(() => expect(queryFloatingToolbar()).toBeNull())
    await expect(editor.querySelector('strong')).toBeNull()

    await userEvent.keyboard('{Control>}b{/Control}')
    await waitFor(() =>
      expect(editor.querySelector('strong')).toHaveTextContent('leve'),
    )
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

const hasTriggerInput = (value: RichTextValue) =>
  /"type":"(slash|mention)_input"/.test(JSON.stringify(value))

export const SlashMenuChoosesByKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Intro')
    await userEvent.keyboard('{Enter}/')

    const listbox = await findSlashMenu()
    await expect(editor).toHaveFocus()
    await expect(editor).toHaveAttribute('aria-controls', listbox.id)
    await expect(optionNames(listbox)).toHaveLength(12)
    const text = within(listbox).getByRole('option', { name: 'Texto' })
    await expect(editor).toHaveAttribute('aria-activedescendant', text.id)

    await userEvent.keyboard('{ArrowDown}')
    const heading = within(listbox).getByRole('option', {
      name: 'Título de seção',
    })
    await waitFor(() =>
      expect(editor).toHaveAttribute('aria-activedescendant', heading.id),
    )
    await expect(heading).toHaveAttribute('aria-selected', 'true')
    await expect(editor).toHaveFocus()

    await userEvent.keyboard('tit')
    await waitFor(() =>
      expect(optionNames(listbox)).toEqual(['Título de seção']),
    )
    await expect(typedText(editor)).toBe('Intro/tit')
    await expect(editor).toHaveAttribute('aria-activedescendant', heading.id)

    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(querySlashMenu()).toBeNull())
    await waitFor(() => expect(editor.querySelector('h2')).not.toBeNull())
    await expect(typedText(editor)).toBe('Intro')
    await expect(editor).not.toHaveAttribute('aria-activedescendant')
    await expect(editor).toHaveFocus()

    await userEvent.keyboard('Seção')
    await waitFor(() =>
      expect(editor.querySelector('h2')).toHaveTextContent('Seção'),
    )
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const SlashMenuChoosesByPointer: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Intro')
    await userEvent.keyboard('{Enter}/')
    const listbox = await findSlashMenu()

    const numbered = within(listbox).getByRole('option', {
      name: 'Lista numerada',
    })
    await userEvent.hover(numbered)
    await waitFor(() =>
      expect(editor).toHaveAttribute('aria-activedescendant', numbered.id),
    )
    await expect(editor).toHaveFocus()

    await userEvent.click(
      within(listbox).getByRole('option', { name: 'Citação' }),
    )
    await waitFor(() => expect(querySlashMenu()).toBeNull())
    await waitFor(() =>
      expect(editor.querySelector('blockquote')).not.toBeNull(),
    )
    await expect(editor).toHaveFocus()

    await userEvent.keyboard('Citada')
    await waitFor(() =>
      expect(editor.querySelector('blockquote')).toHaveTextContent('Citada'),
    )
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const SlashMenuDismisses: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Intro')

    await userEvent.keyboard(' /')
    await findSlashMenu()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(querySlashMenu()).toBeNull())
    await expect(typedText(editor)).toBe('Intro /')
    await expect(editor).toHaveFocus()

    await userEvent.keyboard(' /xyz')
    await findSlashMenu()
    await userEvent.keyboard(' ')
    await waitFor(() => expect(querySlashMenu()).toBeNull())
    await expect(typedText(editor)).toBe('Intro / /xyz ')

    await userEvent.keyboard('e/ou')
    await expect(typedText(editor)).toBe('Intro / /xyz e/ou')
    await expect(querySlashMenu()).toBeNull()

    await userEvent.keyboard(' /ti')
    await findSlashMenu()
    await userEvent.keyboard('{Backspace}{Backspace}')
    await expect(querySlashMenu()).not.toBeNull()
    await userEvent.keyboard('{Backspace}')
    await waitFor(() => expect(querySlashMenu()).toBeNull())
    await expect(typedText(editor)).toBe('Intro / /xyz e/ou ')
    await expect(editor).toHaveFocus()

    await userEvent.keyboard('/ti')
    await findSlashMenu()
    await userEvent.click(canvasElement.ownerDocument.body)
    await waitFor(() => expect(querySlashMenu()).toBeNull())
    await expect(editor).not.toHaveFocus()
    await expect(typedText(editor)).toBe('Intro / /xyz e/ou /ti')
    await waitFor(() =>
      expect(JSON.stringify(lastValue(args.onValueChange))).toContain('/ti'),
    )
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const SlashMenuShowsAStatusWithNoMatch: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Intro')
    await userEvent.keyboard('{Enter}/xyz')

    const listbox = await findSlashMenu()
    await waitFor(() => expect(optionNames(listbox)).toEqual([]))
    const status = await screen.findByText('Nenhum bloco com esse nome')
    await waitFor(() => expect(status).toBeVisible())
    await expect(editor).toHaveFocus()
    await expect(editor).not.toHaveAttribute('aria-activedescendant')

    await userEvent.keyboard('{Backspace}{Backspace}{Backspace}cit')
    await waitFor(() => expect(optionNames(listbox)).toEqual(['Citação']))
    await expect(status).toHaveTextContent('')

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(querySlashMenu()).toBeNull())
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const SlashMenuInsertsExtraBlocks: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Intro')

    await userEvent.keyboard('{Enter}/tarefa{Enter}Comprar pão')
    await waitFor(() =>
      expect(
        editor.querySelector('[data-slate-node=element] [role=checkbox]'),
      ).not.toBeNull(),
    )
    await userEvent.click(within(editor).getByRole('checkbox'))
    await waitFor(() =>
      expect(within(editor).getByRole('checkbox')).toBeChecked(),
    )

    await userEvent.keyboard('{Enter}{Enter}/destaque{Enter}Atenção')
    await waitFor(() => expect(editor.textContent).toContain('Atenção'))

    await userEvent.keyboard('{Enter}{Enter}/codigo{Enter}const a = 1')
    await waitFor(() =>
      expect(editor.querySelector('pre')).toHaveTextContent('const a = 1'),
    )

    await userEvent.keyboard('{Enter}{Enter}/divisor{Enter}Fim')
    await waitFor(() => expect(editor.querySelector('hr')).not.toBeNull())

    await userEvent.keyboard('{Enter}/data{Enter}')
    await waitFor(() => expect(editor.querySelector('time')).not.toBeNull())

    await userEvent.keyboard('{Enter}/tabela{Enter}')
    await waitFor(() =>
      expect(editor.querySelectorAll('td, th').length).toBe(9),
    )
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const TaskBlockCheckboxIsPartOfTheValue: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    defaultValue: [
      {
        checked: true,
        children: [{ text: 'Revisar o layout' }],
        type: 'action_item',
      },
      {
        checked: false,
        children: [{ text: 'Ligar o filtro' }],
        type: 'action_item',
      },
    ],
  },
  play: async ({ args, canvasElement }) => {
    const editor = within(canvasElement).getByRole('textbox', { name: 'Nota' })
    const boxes = within(editor).getAllByRole('checkbox')
    await expect(boxes).toHaveLength(2)
    await expect(boxes[0]).toBeChecked()
    await expect(boxes[1]).not.toBeChecked()

    await userEvent.click(boxes[1] as HTMLElement)
    await waitFor(() => expect(boxes[1]).toBeChecked())
    await waitFor(() =>
      expect(
        lastValue(args.onValueChange).map(
          (node) => (node as { checked?: boolean }).checked,
        ),
      ).toEqual([true, true]),
    )
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const ValueChangeSkipsOpenMenu: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: [paragraph('a')] },
  play: async ({ args, canvasElement }) => {
    const editor = await focusEditor(canvasElement)
    placeCaretAtEnd(editor)
    const onValueChange = args.onValueChange as ReturnType<typeof fn>
    onValueChange.mockClear()

    await userEvent.keyboard(' ')
    await waitFor(() => expect(onValueChange).toHaveBeenCalledTimes(1))

    await userEvent.keyboard('/t')
    await findSlashMenu()
    await waitFor(() => expect(typedText(editor)).toBe('a /t'))
    await expect(onValueChange).toHaveBeenCalledTimes(1)

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(querySlashMenu()).toBeNull())
    await waitFor(() => expect(onValueChange).toHaveBeenCalledTimes(2))
    await expect(onValueChange).toHaveBeenLastCalledWith([paragraph('a /t')])

    for (const value of valuesOf(onValueChange)) {
      await expect(hasTriggerInput(value)).toBe(false)
    }
  },
}

export const CaretLeavingDropsTheMenuToLiteral: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: [paragraph('a')] },
  play: async ({ args, canvasElement }) => {
    const editor = await focusEditor(canvasElement)
    placeCaretAtEnd(editor)

    await userEvent.keyboard(' /tit')
    await findSlashMenu()
    await waitFor(() => expect(typedText(editor)).toBe('a /tit'))

    const firstText = editor.querySelector('[data-slate-string]')?.firstChild
    editor.ownerDocument.getSelection()?.collapse(firstText ?? editor, 0)
    await waitFor(() => expect(querySlashMenu()).toBeNull())
    await expect(typedText(editor)).toBe('a /tit')
    await waitFor(() =>
      expect(args.onValueChange).toHaveBeenLastCalledWith([
        paragraph('a /tit'),
      ]),
    )
  },
}

export const MentionsInsertAPerson: Story = {
  tags: ['!dev', '!autodocs'],
  args: { mentions: sampleMentions },
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Oi')
    await userEvent.keyboard(' @br')

    const listbox = await screen.findByRole('listbox', { name: 'Pessoas' })
    await waitFor(() => expect(optionNames(listbox)).toEqual(['Bruno Lima']))
    await userEvent.keyboard('{Enter}')

    await waitFor(() =>
      expect(editor.querySelector('[data-slate-void=true]')).toHaveTextContent(
        '@Bruno Lima',
      ),
    )
    await waitFor(() =>
      expect(screen.queryByRole('listbox', { name: 'Pessoas' })).toBeNull(),
    )
    await expect(JSON.stringify(lastValue(args.onValueChange))).toContain(
      '"value":"Bruno Lima"',
    )
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const ImagePickerInsertsAnImage: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    onPickImage: fn(async () => ({ alt: 'capa.png', url: pixel })),
  },
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Intro')
    await userEvent.keyboard('{Enter}/imagem{Enter}')

    await waitFor(() => expect(args.onPickImage).toHaveBeenCalledOnce())
    await waitFor(() =>
      expect(editor.querySelector('img')).toHaveAttribute('alt', 'capa.png'),
    )
    await waitFor(() =>
      expect(JSON.stringify(lastValue(args.onValueChange))).toContain('"img"'),
    )
    await waitFor(() => expect(querySlashMenu()).toBeNull())
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const ExitByTheStartCallsOnExitStart: Story = {
  tags: ['!dev', '!autodocs'],
  render: function ExitByTheStartSurface(args) {
    const editor = useRef<RichTextEditorHandle>(null)
    return (
      <div className="flex flex-col gap-4">
        <button onClick={() => editor.current?.focusStart()} type="button">
          Ir ao início
        </button>
        <RichTextEditor {...richTextEditorPtBr} {...args} ref={editor} />
      </div>
    )
  },
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Linha um')
    await userEvent.keyboard('{Enter}Linha dois')
    await waitFor(() => expect(typedText(editor)).toBe('Linha umLinha dois'))

    await userEvent.keyboard('{ArrowUp}')
    await userEvent.keyboard('{Backspace}')
    await expect(args.onExitStart).not.toHaveBeenCalled()
    await expect(typedText(editor)).toBe('Linha umLinha doi')

    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Ir ao início' }),
    )
    await expectCaretAtStart(editor)
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() => expect(args.onExitStart).toHaveBeenCalledTimes(1))
    await userEvent.keyboard('{Backspace}')
    await waitFor(() => expect(args.onExitStart).toHaveBeenCalledTimes(2))
    await expect(typedText(editor)).toBe('Linha umLinha doi')
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const FocusMovesBetweenTitleAndBody: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedRichTextEditor {...richTextEditorControlArgs} autoFocusTitle />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const field = canvas.getByRole('textbox', { name: 'Título' })
    const editor = canvas.getByRole('textbox', { name: 'Nota' })

    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.keyboard('Verbos{Enter}')
    await waitFor(() => expect(editor).toHaveFocus())

    await startTyping(canvasElement, 'Corpo')
    await waitFor(() => expect(typedText(editor)).toBe('Corpo'))
    await userEvent.keyboard('{ArrowUp}')
    await waitFor(() => expect(field).toHaveFocus())
    await expect(field).toHaveValue('Verbos')
  },
}

const threeBlocks = [
  paragraph('Primeiro'),
  paragraph('Segundo'),
  paragraph('Terceiro'),
]

const HandleRoom: Decorator = (Story) => (
  <div className="ps-10">
    <Story />
  </div>
)

export const HandlesMoveBlocksByKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: threeBlocks, draggableBlocks: true },
  decorators: [HandleRoom],
  play: async ({ args, canvasElement }) => {
    const editor = within(canvasElement).getByRole('textbox')
    const handles = within(canvasElement).getAllByRole('button', {
      name: 'Mover bloco',
    })
    await expect(handles).toHaveLength(3)

    handles[0]?.focus()
    await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}')
    await waitFor(() =>
      expect(typedText(editor)).toBe('SegundoPrimeiroTerceiro'),
    )

    const moved = within(canvasElement).getAllByRole('button', {
      name: 'Mover bloco',
    })
    moved[2]?.focus()
    await userEvent.keyboard('{Alt>}{ArrowUp}{/Alt}')
    await waitFor(() =>
      expect(typedText(editor)).toBe('SegundoTerceiroPrimeiro'),
    )
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const EscapeSelectsTheCurrentBlock: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: threeBlocks, draggableBlocks: true },
  decorators: [HandleRoom],
  play: async ({ args, canvasElement }) => {
    const editor = within(canvasElement).getByRole('textbox')
    placeCaretAtEnd(editor, editor.querySelector('[data-slate-string]'))
    await waitFor(() => expect(editor).toHaveFocus())

    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll('[data-block-selected]'),
      ).toHaveLength(1),
    )

    await waitFor(() =>
      expect(screen.getByLabelText('Blocos selecionados')).toHaveFocus(),
    )
    await userEvent.keyboard('{Backspace}')
    await waitFor(() => expect(typedText(editor)).toBe('SegundoTerceiro'))
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

const features = { align: true, h1: true } as const

function FixedToolbarEditor(
  props: Readonly<{ onValueChange?: (value: RichTextValue) => void }>,
) {
  const editor = useRichTextEditor({ features })
  return (
    <RichTextEditor
      {...richTextEditorPtBr}
      aria-label="Nota"
      editor={editor}
      floatingToolbar={false}
      toolbar={
        <RichTextToolbar aria-label="Formatação do documento" className="mb-3">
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
      {...(props.onValueChange ? { onValueChange: props.onValueChange } : {})}
    >
      <SelectionProbe />
    </RichTextEditor>
  )
}

function SelectionProbe() {
  const expanded = useEditorSelector(
    (current) =>
      current.selection !== null && RangeApi.isExpanded(current.selection),
    [],
  )
  return <output>{expanded ? 'com seleção' : 'sem seleção'}</output>
}

export const FixedToolbarFormatsTheDocument: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <FixedToolbarEditor onValueChange={args.onValueChange} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const toolbar = canvas.getByRole('toolbar', {
      name: 'Formatação do documento',
    })
    const undo = within(toolbar).getByRole('button', { name: 'Desfazer' })
    await expect(undo).toHaveAttribute('aria-disabled', 'true')

    const editor = await startTyping(canvasElement, 'Olá mundo')
    await waitFor(() =>
      expect(undo).not.toHaveAttribute('aria-disabled', 'true'),
    )
    await extendSelectionBackward(editor, 5)
    await waitFor(() =>
      expect(canvas.getByRole('status')).toHaveTextContent('com seleção'),
    )
    await userEvent.click(
      within(toolbar).getByRole('button', { name: 'Negrito' }),
    )
    await waitFor(() =>
      expect(lastValue(args.onValueChange)[0]?.children).toContainEqual({
        bold: true,
        text: 'mundo',
      }),
    )
    await expect(queryFloatingToolbar()).toBeNull()

    await userEvent.click(undo)
    await waitFor(() =>
      expect(
        lastValue(args.onValueChange)[0]?.children.some((leaf) => leaf.bold),
      ).toBe(false),
    )
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const OptInHeadingAndAlignment: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <FixedToolbarEditor onValueChange={args.onValueChange} />,
  play: async ({ args, canvasElement }) => {
    const toolbar = within(canvasElement).getByRole('toolbar', {
      name: 'Formatação do documento',
    })
    const editor = await startTyping(canvasElement, 'Contrato')
    await userEvent.click(
      within(toolbar).getByRole('button', { name: 'Título 1' }),
    )
    await waitFor(() =>
      expect(editor.querySelector('h1')).toHaveTextContent('Contrato'),
    )
    await userEvent.click(
      within(toolbar).getByRole('button', { name: 'Centralizar' }),
    )
    await waitFor(() =>
      expect(editor.querySelector('h1')?.style.textAlign).toBe('center'),
    )
    await expect(lastValue(args.onValueChange)[0]).toMatchObject({
      align: 'center',
      type: 'h1',
    })
  },
}

export const ReadOnlyIgnoresTyping: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: [paragraph('Texto fixo')], readOnly: true },
  play: async ({ args, canvasElement }) => {
    const editor = within(canvasElement).getByRole('document', { name: 'Nota' })
    await expect(editor).toHaveAttribute('contenteditable', 'false')
    placeCaretAtEnd(editor)
    await userEvent.keyboard('mais')
    await expect(typedText(editor)).toBe('Texto fixo')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(
      within(canvasElement).queryByRole('button', { name: 'Mover bloco' }),
    ).toBeNull()
  },
}

function ReplaceableDocument() {
  const editor = useRichTextEditor({ defaultValue: [paragraph('Primeira')] })
  return (
    <RichTextEditor
      {...richTextEditorPtBr}
      aria-label="Nota"
      editor={editor}
      toolbar={<ReplaceButton editor={editor} />}
    >
      <WordCount />
    </RichTextEditor>
  )
}

function ReplaceButton({
  editor,
}: Readonly<{ editor: RichTextEditorInstance }>) {
  return (
    <Button
      onClick={() =>
        editor.tf.setValue([paragraph('Segunda versão do documento')])
      }
      size="sm"
      variant="outline"
    >
      Trocar documento
    </Button>
  )
}

function WordCount() {
  const words = useEditorSelector(
    (current) => richTextStats(current.children as RichTextValue).words,
    [],
  )
  return <output>{`${words} palavras`}</output>
}

export const ExternalEditorReplacesTheDocument: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ReplaceableDocument />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const editor = canvas.getByRole('textbox')
    await waitFor(() => expect(typedText(editor)).toBe('Primeira'))
    await expect(canvas.getByRole('status')).toHaveTextContent('1 palavras')
    await userEvent.click(
      canvas.getByRole('button', { name: 'Trocar documento' }),
    )
    await waitFor(() =>
      expect(typedText(editor)).toBe('Segunda versão do documento'),
    )
    await expect(canvas.getByRole('status')).toHaveTextContent('4 palavras')
  },
}

const cell = (text: string) => ({
  children: [{ children: [{ text }], type: 'p' }],
  type: 'td',
})

const table: RichTextValue = [
  {
    children: [
      { children: [cell('A1'), cell('B1')], type: 'tr' },
      { children: [cell('A2'), cell('B2')], type: 'tr' },
    ],
    type: 'table',
  },
]

export const TableColumnResizesByKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: table },
  play: async ({ args, canvasElement }) => {
    const handles = within(canvasElement).getAllByRole('separator', {
      name: 'Redimensionar coluna',
    })
    await expect(handles.length).toBeGreaterThan(0)
    const before = handles[0]?.getBoundingClientRect().width ?? 0
    const column = handles[0]?.closest('td')
    const width = column?.getBoundingClientRect().width ?? 0
    handles[0]?.focus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => {
      const next = lastValue(args.onValueChange)[0] as { colSizes?: number[] }
      expect(next.colSizes?.[0]).toBe(Math.round(width + 16))
    })
    await expect(before).toBeGreaterThanOrEqual(0)
    await expectVocabulary(lastValue(args.onValueChange))
  },
}

export const TableHandlesHiddenWhenReadOnly: Story = {
  tags: ['!dev', '!autodocs'],
  args: { defaultValue: table, readOnly: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('separator')).toBeNull()
  },
}

function TableActionsEditor(
  props: Readonly<{ onValueChange?: (value: RichTextValue) => void }>,
) {
  const editor = useRichTextEditor({ defaultValue: table })
  return (
    <RichTextEditor
      {...richTextEditorPtBr}
      aria-label="Nota"
      editor={editor}
      toolbar={
        <div className="mb-3 flex gap-2">
          <Button
            onClick={() => addTableRow(editor, 'after')}
            onMouseDown={(event) => event.preventDefault()}
            size="sm"
            variant="outline"
          >
            Adicionar linha
          </Button>
          <Button
            onClick={() => toggleTableHeaderRow(editor)}
            onMouseDown={(event) => event.preventDefault()}
            size="sm"
            variant="outline"
          >
            Alternar cabeçalho
          </Button>
        </div>
      }
      {...(props.onValueChange ? { onValueChange: props.onValueChange } : {})}
    />
  )
}

export const TableActionsEditTheTableUnderTheCaret: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <TableActionsEditor onValueChange={args.onValueChange} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const editor = canvas.getByRole('textbox')
    placeCaretAtEnd(editor, editor.querySelector('[data-slate-string]'))
    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar linha' }),
    )
    await waitFor(() =>
      expect(
        (lastValue(args.onValueChange)[0] as { children: unknown[] }).children,
      ).toHaveLength(3),
    )
    placeCaretAtEnd(editor, editor.querySelector('[data-slate-string]'))
    await userEvent.click(
      canvas.getByRole('button', { name: 'Alternar cabeçalho' }),
    )
    await waitFor(() => expect(editor.querySelectorAll('th')).toHaveLength(2))
  },
}

export const MentionWithAvatarShowsItInMenuAndText: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    mentions: [
      { avatar: { fallback: 'BL' }, id: 'bruno', label: 'Bruno Lima' },
      { id: 'carla', label: 'Carla Dias' },
    ],
  },
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Oi')
    await userEvent.keyboard(' @br')
    const listbox = await screen.findByRole('listbox', { name: 'Pessoas' })
    await expect(within(listbox).getByText('BL')).toBeInTheDocument()
    await userEvent.keyboard('{Enter}')
    await waitFor(() =>
      expect(editor.querySelector('[data-slate-void=true]')).toHaveTextContent(
        'BL@Bruno Lima',
      ),
    )
    await expect(lastValue(args.onValueChange)[0]?.children).toContainEqual(
      expect.objectContaining({
        avatar: { fallback: 'BL' },
        type: 'mention',
        value: 'Bruno Lima',
      }),
    )
  },
}

export const TitleAutoFocusesAndNamesTheHeading: TitleStory = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <TitleSurface {...args} />,
  args: { ...titleArgs, autoFocus: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heading = canvas.getByRole('heading', { level: 1 })
    await expect(heading).toHaveAccessibleName('Nota sem título')
    const field = canvas.getByRole('textbox', { name: 'Título' })
    await expect(field).toHaveAttribute('placeholder', 'Nota sem título')
    await waitFor(() => expect(field).toHaveFocus())
  },
}

export const TitleEnterHandsOffInsteadOfBreakingTheLine: TitleStory = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <TitleSurface {...args} />,
  args: { ...titleArgs, autoFocus: true },
  play: async ({ args, canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Título' })
    await waitFor(() => expect(field).toHaveFocus())

    await userEvent.keyboard('Phrasal verbs{Enter}')
    await expect(args.onChange).toHaveBeenLastCalledWith('Phrasal verbs')
    await expect(args.onEnter).toHaveBeenCalledTimes(1)
    await expect(field).toHaveValue('Phrasal verbs')
  },
}

export const TitleArrowDownAtTheEndHandsOff: TitleStory = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <TitleSurface {...args} />,
  args: { ...titleArgs, autoFocus: true },
  play: async ({ args, canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Título' })
    await waitFor(() => expect(field).toHaveFocus())

    await userEvent.keyboard('Phrasal verbs{ArrowDown}')
    await expect(args.onArrowDownAtEnd).toHaveBeenCalledTimes(1)
  },
}

export const EmptyLabelNamesHeadingUntilText: TitleStory = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <TitleSurface {...args} />,
  args: titleArgs,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heading = canvas.getByRole('heading', { level: 1 })
    await expect(heading.querySelector('.sr-only')).toHaveTextContent(
      'Nota sem título',
    )

    const field = canvas.getByRole('textbox', { name: 'Título' })
    await userEvent.type(field, 'Phrasal verbs')
    await expect(heading.querySelector('.sr-only')).toBeNull()
    await expect(field).toHaveValue('Phrasal verbs')
  },
}

export const PastedLineBreaksFlatten: TitleStory = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <TitleSurface {...args} />,
  args: titleArgs,
  play: async ({ args, canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', {
      name: 'Título',
    })
    await userEvent.click(field)
    await userEvent.paste('Phrasal\n\nverbs')
    await expect(args.onChange).toHaveBeenCalledTimes(1)
    await expect(args.onChange).toHaveBeenCalledWith('Phrasal verbs')
    await expect(field).toHaveValue('Phrasal verbs')
  },
}

export const CounterDescribesTheField: TitleStory = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <TitleSurface {...args} />,
  args: { ...titleArgs, counterFrom: 5, defaultValue: 'Phrasal', max: 80 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const field = canvas.getByRole('textbox', { name: 'Título' })
    const counter = canvas.getByText('7/80')
    await expect(field).toHaveAttribute('aria-describedby', counter.id)
  },
}

export const CounterAppearsFromCounterFrom: TitleStory = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <TitleSurface {...args} />,
  args: { ...titleArgs, counterFrom: 10, defaultValue: 'Phrasal', max: 80 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const field = canvas.getByRole('textbox', { name: 'Título' })
    await expect(
      canvasElement.querySelector('[data-slot=editor-title-counter]'),
    ).toBeNull()
    await expect(field).not.toHaveAttribute('aria-describedby')

    await userEvent.type(field, ' verbs')
    await expect(await canvas.findByText('13/80')).toBeVisible()
  },
}

export const MaxStopsTheTitle: TitleStory = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <TitleSurface {...args} />,
  args: { ...titleArgs, max: 5 },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Título' })
    await userEvent.type(field, 'Phrasal')
    await expect(field).toHaveValue('Phras')
  },
}

export const Article: UsageStory = {
  tags: ['!dev', '!autodocs'],
  parameters: usageParameters,
  args: {
    draggableBlocks: true,
    initial: { body: article, title: 'Como escrevemos o design system' },
    label: 'Artigo',
    pickImages: true,
    storageKey: articleKey,
    titleLabel: 'Artigo sem título',
  },
  beforeEach: () => clearStored(articleKey),
  render: (args) => (
    <div className="w-3xl max-w-full">
      <UsageDocument {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const editor = canvas.getByRole('textbox', { name: 'Artigo' })
    await expect(editor.querySelector('h2')).toHaveTextContent(
      'Por que começamos pelos patterns',
    )
    await expect(editor.querySelector('a')).toHaveAttribute(
      'href',
      'https://example.com/guia',
    )
    await expect(editor.querySelector('pre')).toHaveTextContent(
      'compor(pattern)',
    )
  },
}

export const Checklist: UsageStory = {
  tags: ['!dev', '!autodocs'],
  parameters: usageParameters,
  args: {
    draggableBlocks: true,
    initial: { body: tasks, title: 'Tarefas da semana' },
    label: 'Tarefas',
    mentions: sampleMentions,
    storageKey: tasksKey,
    titleLabel: 'Lista sem título',
  },
  beforeEach: () => clearStored(tasksKey),
  render: (args) => (
    <div className="w-2xl max-w-full">
      <UsageDocument {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const editor = canvas.getByRole('textbox', { name: 'Tarefas' })
    const boxes = within(editor).getAllByRole('checkbox')
    await expect(boxes).toHaveLength(3)
    await expect(boxes[0]).toBeChecked()
    await expect(boxes[1]).not.toBeChecked()
  },
}

export const MeetingNotes: UsageStory = {
  tags: ['!dev', '!autodocs'],
  parameters: usageParameters,
  args: {
    initial: { body: meetingNotes, title: 'Ata da reunião' },
    label: 'Ata',
    storageKey: notesKey,
    titleLabel: 'Ata sem título',
  },
  beforeEach: () => clearStored(notesKey),
  render: (args) => (
    <div className="w-2xl max-w-full">
      <UsageDocument {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const editor = canvas.getByRole('textbox', { name: 'Ata' })
    await expect(editor).toHaveTextContent('Decidimos manter o Plate')
    await expect(editor.querySelectorAll('th')).toHaveLength(2)
    await expect(editor.querySelectorAll('td')).toHaveLength(4)
    await expect(editor.querySelector('hr')).not.toBeNull()
    await expect(editor.querySelector('pre')).toHaveTextContent('bun run check')
  },
}

const briefEditor = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('textbox', { name: 'Briefing' })

export const CampaignBriefTemplate: CampaignStory = {
  tags: ['!dev', '!autodocs'],
  ...campaignBriefStory,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('textbox', { name: 'Título' })).toHaveValue(
      '',
    )
    await expect(
      canvas.getByRole('textbox', { name: 'Descrição' }),
    ).toHaveAttribute('placeholder', 'Adicione uma descrição')

    const properties = canvas.getByRole('group', {
      name: 'Propriedades do briefing',
    })
    await expect(
      within(properties)
        .getAllByRole('combobox')
        .map((property) => property.getAttribute('aria-label')),
    ).toEqual(['Objetivo primário', 'Objetivo secundário', 'Target esperado'])

    const headings = Array.from(
      briefEditor(canvasElement).querySelectorAll('h2'),
      (heading) => heading.textContent,
    )
    await expect(headings).toEqual([
      'Audiência-alvo',
      'Mensagem',
      'Tom de voz',
      'Nota de planejamento',
      'URLs de rastreamento',
      'Leituras de aquisição',
    ])
    await expect(
      canvas.getByText('0 de 6 seções preenchidas'),
    ).toBeInTheDocument()
    await expect(canvas.getByText('Ainda não salvo')).toBeInTheDocument()
  },
}

export const CampaignBriefFilled: CampaignStory = {
  tags: ['!dev', '!autodocs'],
  ...campaignBriefStory,
  args: { ...campaignBriefStory.args, initial: filled },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('combobox', {
        name: 'Objetivo primário: Gerar novas consultas',
      }),
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole('combobox', {
        name: 'Target esperado: Conversa no WhatsApp',
      }),
    ).toBeInTheDocument()
    await expect(
      within(briefEditor(canvasElement)).getByRole('link', {
        name: trackingUrl('whatsapp'),
      }),
    ).toHaveAttribute('href', trackingUrl('whatsapp'))
    await expect(
      canvas.getByText('6 de 6 seções preenchidas'),
    ).toBeInTheDocument()
  },
}
