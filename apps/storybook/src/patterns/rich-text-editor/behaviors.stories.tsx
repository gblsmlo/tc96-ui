import type { Decorator } from '@storybook/react-vite'
import {
  richTextElementTypes,
  richTextHasNodeId,
  richTextStats,
} from '@tc96/core/helpers/rich-text'
import {
  addTableRow,
  defaultMaxListDepth,
  EditorTitle,
  type EditorTitleHandle,
  type EditorTitleProps,
  RICH_TEXT_ELEMENTS,
  RichTextAlignButton,
  RichTextBlockButton,
  RichTextEditor,
  type RichTextEditorHandle,
  type RichTextEditorInstance,
  type RichTextEditorProps,
  RichTextHistoryButton,
  type RichTextMark,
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
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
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
  editorTitlePtBr,
  richTextEditorPtBr,
} from './fixtures/rich-text-editor-texts.ts'
import {
  englishLabels,
  paragraph,
  pixel,
  RichTextEditorCanvas,
  sampleMentions,
} from './rich-text-editor-fixtures'

interface BehaviorArgs extends RichTextEditorProps {
  titleArgs: EditorTitleProps
}

const titleArgs = {
  emptyLabel: 'Nota sem título',
  onArrowDownAtEnd: fn(),
  onChange: fn(),
  onEnter: fn(),
}

const meta = preview.type<{ args: BehaviorArgs }>().meta({
  args: {
    ...richTextEditorPtBr,
    'aria-label': 'Nota',
    onExitStart: fn(),
    onValueChange: fn(),
    placeholder: 'Escreva sua nota, ou digite / para escolher um bloco',
    titleArgs,
  },
  component: metaComponent<BehaviorArgs>(RichTextEditor),
  decorators: [RichTextEditorCanvas],
  parameters: { layout: 'padded' },
  render: ({ titleArgs: _title, ...args }) => <RichTextEditor {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Rich Text Editor/Behaviors',
})

const { focusEditor, startTyping } = richTextTyping('Nota')

interface PlayContext {
  args: { onValueChange?: unknown }
  canvasElement: HTMLElement
}

function lastValue(onValueChange: unknown): RichTextValue {
  const calls = (onValueChange as ReturnType<typeof fn>).mock.calls
  return calls.at(-1)?.[0] as RichTextValue
}

function valuesOf(onValueChange: unknown): RichTextValue[] {
  return (onValueChange as ReturnType<typeof fn>).mock.calls.map(
    ([value]) => value as RichTextValue,
  )
}

async function expectVocabulary(value: RichTextValue) {
  const outside = richTextElementTypes(value).filter(
    (type) => !(RICH_TEXT_ELEMENTS as readonly string[]).includes(type),
  )
  await expect(outside).toEqual([])
  await expect(richTextHasNodeId(value)).toBe(false)
}

const maxListNesting = (nodes: readonly unknown[]): number =>
  Math.max(
    0,
    ...nodes.map((node) => {
      const { children, type } = node as { children?: unknown[]; type?: string }
      if (!children) return 0
      return (type === 'ul' || type === 'ol' ? 1 : 0) + maxListNesting(children)
    }),
  )

const markLabel = {
  bold: 'Negrito',
  code: 'Código',
  highlight: 'Destaque de texto',
  italic: 'Itálico',
  strikethrough: 'Tachado',
  underline: 'Sublinhado',
} as const satisfies Record<RichTextMark, string>

const selectionOf = (editor: HTMLElement) => editor.ownerDocument.getSelection()

const findSlashMenu = () => screen.findByRole('listbox', { name: 'Blocos' })

const querySlashMenu = () => screen.queryByRole('listbox', { name: 'Blocos' })

const optionNames = (listbox: HTMLElement) =>
  within(listbox)
    .queryAllByRole('option')
    .map((option) => option.textContent)

async function toggleMark(
  { args, canvasElement }: PlayContext,
  mark: RichTextMark,
  tag: string,
) {
  const editor = await startTyping(canvasElement, 'antes marcado')
  await extendSelectionBackward(editor, 'marcado'.length)

  const button = await pressFloatingButton(markLabel[mark])
  await waitFor(() => expect(button).toHaveAttribute('aria-pressed', 'true'))
  await waitFor(() => expect(editor.querySelector(tag)).not.toBeNull())

  await expect(selectionOf(editor)?.toString()).toBe('marcado')
  await expectVocabulary(lastValue(args.onValueChange))
  return editor.querySelector(tag)
}

async function typeShortcut(
  { args, canvasElement }: PlayContext,
  shortcut: string,
  selector: string,
) {
  const editor = await startTyping(canvasElement, `${shortcut}Verbos`, 'Verbos')
  await waitFor(() => expect(editor.querySelector(selector)).not.toBeNull())

  await expect(typedText(editor)).toBe('Verbos')
  await expectVocabulary(lastValue(args.onValueChange))
  return editor.querySelector(selector)
}

async function dragSelection(editor: HTMLElement, from: number, to: number) {
  const text = editor.querySelector('[data-slate-string]') as HTMLElement
  await userEvent.pointer([
    { keys: '[MouseLeft>]', offset: from, target: text },
    { offset: to, target: text },
    { keys: '[/MouseLeft]' },
  ])
  return text
}

const textOf = (node: unknown): string => {
  const { children, text } = node as { children?: unknown[]; text?: string }
  return text ?? (children ?? []).map(textOf).join('')
}

export const PlaceholderShowsUntilTyping = meta.story({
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
})

export const LabelsCanBeReplaced = meta.story({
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
})

export const PastedHtmlMapsToVocabulary = meta.story({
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
})

export const ToolbarTogglesBold = meta.story({
  play: async (context) => {
    await expect(await toggleMark(context, 'bold', 'strong')).toHaveTextContent(
      'marcado',
    )
  },
})

export const ToolbarTogglesItalic = meta.story({
  play: async (context) => {
    await expect(await toggleMark(context, 'italic', 'em')).toHaveTextContent(
      'marcado',
    )
  },
})

export const ToolbarTogglesUnderline = meta.story({
  play: async (context) => {
    await expect(await toggleMark(context, 'underline', 'u')).toHaveTextContent(
      'marcado',
    )
  },
})

export const ToolbarTogglesStrikethrough = meta.story({
  play: async (context) => {
    await expect(
      await toggleMark(context, 'strikethrough', 's'),
    ).toHaveTextContent('marcado')
  },
})

export const ToolbarTogglesCode = meta.story({
  play: async (context) => {
    await expect(await toggleMark(context, 'code', 'code')).toHaveTextContent(
      'marcado',
    )
  },
})

export const ToolbarTogglesHighlight = meta.story({
  play: async (context) => {
    await expect(
      await toggleMark(context, 'highlight', 'mark'),
    ).toHaveTextContent('marcado')
  },
})

export const ShortcutMakesHeading = meta.story({
  play: async (context) => {
    await expect(await typeShortcut(context, '## ', 'h2')).toHaveTextContent(
      'Verbos',
    )
  },
})

export const ShortcutMakesSubheading = meta.story({
  play: async (context) => {
    await expect(await typeShortcut(context, '### ', 'h3')).toHaveTextContent(
      'Verbos',
    )
  },
})

export const ShortcutMakesBlockquote = meta.story({
  play: async (context) => {
    await expect(
      await typeShortcut(context, '> ', 'blockquote'),
    ).toHaveTextContent('Verbos')
  },
})

export const ShortcutMakesBulletedList = meta.story({
  play: async (context) => {
    await expect(
      await typeShortcut(context, '- ', 'ul > li'),
    ).toHaveTextContent('Verbos')
  },
})

export const ShortcutMakesNumberedList = meta.story({
  play: async (context) => {
    await expect(
      await typeShortcut(context, '1. ', 'ol > li'),
    ).toHaveTextContent('Verbos')
  },
})

export const NestedListsStopAtTheCap = meta.story({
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
})

export const TabLeavesAList = meta.story({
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
})

export const SingleLevelListsDoNotNest = meta.story({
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
})

export const ToolbarOpensOnSelection = meta.story({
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
    await expect(queryFloatingToolbar()).toBeNull()
    await expectVocabulary(lastValue(args.onValueChange))
  },
})

export const ToolbarBlockTypeSelectChangesTheBlock = meta.story({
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
})

export const ToolbarLinkAppliesTheAddress = meta.story({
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
})

export const ToolbarReachableByKeyboard = meta.story({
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
})

const hasTriggerInput = (value: RichTextValue) =>
  /"type":"(slash|mention)_input"/.test(JSON.stringify(value))

export const SlashMenuChoosesByKeyboard = meta.story({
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
})

export const SlashMenuChoosesByPointer = meta.story({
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
})

export const SlashMenuDismisses = meta.story({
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
})

export const SlashMenuShowsAStatusWithNoMatch = meta.story({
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
    await expect(querySlashMenu()).toBeNull()
    await expectVocabulary(lastValue(args.onValueChange))
  },
})

export const SlashMenuInsertsExtraBlocks = meta.story({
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
})

export const TaskBlockCheckboxIsPartOfTheValue = meta.story({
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
})

export const ValueChangeSkipsOpenMenu = meta.story({
  args: { defaultValue: [paragraph('a')] },
  play: async ({ args, canvasElement }) => {
    const editor = await focusEditor(canvasElement)
    placeCaretAtEnd(editor)
    const onValueChange = args.onValueChange as ReturnType<typeof fn>
    await expect(onValueChange).not.toHaveBeenCalled()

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
})

export const CaretLeavingDropsTheMenuToLiteral = meta.story({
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
})

export const MentionsInsertAPerson = meta.story({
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
})

export const ImagePickerInsertsAnImage = meta.story({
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
    await expect(querySlashMenu()).toBeNull()
    await expectVocabulary(lastValue(args.onValueChange))
  },
})

export const ExitByTheStartCallsOnExitStart = meta.story({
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
})

function TitleAndBody() {
  const title = useRef<EditorTitleHandle>(null)
  const body = useRef<RichTextEditorHandle>(null)
  return (
    <>
      <EditorTitle
        {...editorTitlePtBr}
        autoFocus
        emptyLabel="Nota sem título"
        onEnter={() => body.current?.focusStart()}
        ref={title}
      />
      <RichTextEditor
        {...richTextEditorPtBr}
        aria-label="Nota"
        onExitStart={() => title.current?.focusEnd()}
        ref={body}
      />
    </>
  )
}

export const FocusMovesBetweenTitleAndBody = meta.story({
  render: () => <TitleAndBody />,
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
})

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

export const HandlesMoveBlocksByKeyboard = meta.story({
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
})

export const EscapeSelectsTheCurrentBlock = meta.story({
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
})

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

export const FixedToolbarFormatsTheDocument = meta.story({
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
})

export const OptInHeadingAndAlignment = meta.story({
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
})

export const ReadOnlyIgnoresTyping = meta.story({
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
})

export const FocusLeavesOnlyWithTheWholeEditor = meta.story({
  args: { onFocusChange: fn() },
  play: async ({ args, canvasElement }) => {
    const editor = await startTyping(canvasElement, 'Uma frase para marcar')
    await expect(args.onFocusChange).toHaveBeenLastCalledWith(true)
    await dragSelection(editor, 4, 9)

    const toolbar = await findFloatingToolbar()
    await userEvent.click(within(toolbar).getByRole('button', { name: 'Link' }))
    const input = await screen.findByRole('textbox', {
      name: 'Endereço do link',
    })
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.type(input, 'https://example.com{Enter}')
    await waitFor(() => expect(editor).toHaveFocus())
    await expect(args.onFocusChange).toHaveBeenCalledTimes(1)

    editor.blur()
    await waitFor(() =>
      expect(args.onFocusChange).toHaveBeenLastCalledWith(false),
    )
    await expect(args.onFocusChange).toHaveBeenCalledTimes(2)
  },
})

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

export const ExternalEditorReplacesTheDocument = meta.story({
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
})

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

export const TableColumnResizesByKeyboard = meta.story({
  args: { defaultValue: table },
  play: async ({ args, canvasElement }) => {
    const handles = within(canvasElement).getAllByRole('separator', {
      name: 'Redimensionar coluna',
    })
    await expect(handles.length).toBeGreaterThan(0)
    const column = handles[0]?.closest('td')
    const width = column?.getBoundingClientRect().width ?? 0
    handles[0]?.focus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() => {
      const next = lastValue(args.onValueChange)[0] as { colSizes?: number[] }
      expect(next.colSizes?.[0]).toBe(Math.round(width + 16))
    })
    await expectVocabulary(lastValue(args.onValueChange))
  },
})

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

export const TableActionsEditTheTableUnderTheCaret = meta.story({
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
})

export const MentionWithAvatarShowsItInMenuAndText = meta.story({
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
})

export const TitleEnterHandsOffInsteadOfBreakingTheLine = meta.story({
  render: ({ titleArgs }) => (
    <EditorTitle {...editorTitlePtBr} {...titleArgs} />
  ),
  args: { titleArgs: { ...titleArgs, autoFocus: true } },
  play: async ({ args, canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Título' })
    await waitFor(() => expect(field).toHaveFocus())

    await userEvent.keyboard('Phrasal verbs{Enter}')
    await expect(args.titleArgs.onChange).toHaveBeenLastCalledWith(
      'Phrasal verbs',
    )
    await expect(args.titleArgs.onEnter).toHaveBeenCalledTimes(1)
    await expect(field).toHaveValue('Phrasal verbs')
  },
})

export const TitleArrowDownAtTheEndHandsOff = meta.story({
  render: ({ titleArgs }) => (
    <EditorTitle {...editorTitlePtBr} {...titleArgs} />
  ),
  args: { titleArgs: { ...titleArgs, autoFocus: true } },
  play: async ({ args, canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Título' })
    await waitFor(() => expect(field).toHaveFocus())

    await userEvent.keyboard('Phrasal verbs{ArrowDown}')
    await expect(args.titleArgs.onArrowDownAtEnd).toHaveBeenCalledTimes(1)
  },
})

export const EmptyLabelNamesHeadingUntilText = meta.story({
  render: ({ titleArgs }) => (
    <EditorTitle {...editorTitlePtBr} {...titleArgs} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heading = canvas.getByRole('heading', { level: 1 })
    await expect(within(heading).getByText('Nota sem título')).toBeVisible()

    const field = canvas.getByRole('textbox', { name: 'Título' })
    await userEvent.type(field, 'Phrasal verbs')
    await expect(within(heading).queryByText('Nota sem título')).toBeNull()
    await expect(field).toHaveValue('Phrasal verbs')
  },
})

export const PastedLineBreaksFlatten = meta.story({
  render: ({ titleArgs }) => (
    <EditorTitle {...editorTitlePtBr} {...titleArgs} />
  ),
  play: async ({ args, canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', {
      name: 'Título',
    })
    await userEvent.click(field)
    await userEvent.paste('Phrasal\n\nverbs')
    await expect(args.titleArgs.onChange).toHaveBeenCalledTimes(1)
    await expect(args.titleArgs.onChange).toHaveBeenCalledWith('Phrasal verbs')
    await expect(field).toHaveValue('Phrasal verbs')
  },
})

export const CounterAppearsFromCounterFrom = meta.story({
  render: ({ titleArgs }) => (
    <EditorTitle {...editorTitlePtBr} {...titleArgs} />
  ),
  args: {
    titleArgs: {
      ...titleArgs,
      counterFrom: 10,
      defaultValue: 'Phrasal',
      max: 80,
    },
  },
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
})

export const MaxStopsTheTitle = meta.story({
  render: ({ titleArgs }) => (
    <EditorTitle {...editorTitlePtBr} {...titleArgs} />
  ),
  args: { titleArgs: { ...titleArgs, max: 5 } },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', { name: 'Título' })
    await userEvent.type(field, 'Phrasal')
    await expect(field).toHaveValue('Phras')
  },
})
