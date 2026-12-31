'use client'

import { AtIcon } from '@phosphor-icons/react'
import { stripRichTextNodeIds } from '@tc96/core/helpers/rich-text'
import { cn } from '@tc96/utils'
import {
  PointApi,
  RangeApi,
  type SlateEditor,
  type TRange,
  type Value,
} from 'platejs'
import {
  Plate,
  PlateContent,
  type PlateContentProps,
  type PlateEditor,
  useEditorReadOnly,
  useEditorRef,
  usePlateEditor,
} from 'platejs/react'
import type {
  KeyboardEvent,
  ReactElement,
  ReactNode,
  Ref,
  RefObject,
} from 'react'
import { useEffect, useId, useImperativeHandle, useMemo, useRef } from 'react'
import { type BlockDragLabels, selectCurrentBlock } from './block-draggable'
import {
  insertImage,
  RichTextContentContext,
  type RichTextContentLabels,
  type RichTextExtraBlock,
  type RichTextImage,
} from './extra-blocks'
import { FloatingToolbar } from './floating-toolbar'
import type { LinkButtonLabels } from './link-button'
import {
  hasTriggerInput,
  MENTION_INPUT_TYPE,
  MENTION_TYPE,
  type RichTextAvatar,
  type RichTextBlock,
  type RichTextEditorFeatures,
  type RichTextMark,
  richTextEditorOptions,
} from './plugins'
import {
  applySlashMenuOption,
  SlashMenu,
  type SlashMenuBlock,
  type SlashMenuOption,
  slashMenuOptions,
  useSlashMenu,
} from './slash-menu'
import { useFocusChange } from './use-focus-change'
import { usePatternTexts } from '../locale/use-pattern-texts'
import { defaultRichTextEditorTexts } from './texts'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

/** The editor document: an array of block nodes, without node ids or menu trigger inputs. */
export type RichTextValue = Value

/** A person offered in the `@` menu and inserted as an inline mention. */
export interface RichTextMention {
  /** Avatar shown in the menu option and before the mention text; without it the option shows the `@` icon. */
  avatar?: RichTextAvatar
  /** Stable identifier of the person, used as the menu option key. */
  id: string
  /** Name shown in the menu and written as the mention text. */
  label: string
}

/** The Plate editor instance behind `RichTextEditor`. */
export type RichTextEditorInstance = PlateEditor

/** Imperative handle exposed through the `ref` of `RichTextEditor`. */
export interface RichTextEditorHandle {
  /** The Plate editor instance, for reading or transforming the document. */
  editor: RichTextEditorInstance
  /** Moves focus to the start of the document. */
  focusStart: () => void
}

/** Options of `useRichTextEditor`; they decide which plugins the editor has. */
export interface RichTextEditorOptions {
  /** Labels of the drag handle and its menu; defaults to the English labels. */
  blockDragLabels?: BlockDragLabels
  /** Initial document, read once when the editor is created. */
  defaultValue?: RichTextValue
  /** Adds a drag handle and block selection to every top-level block. Defaults to `false`. */
  draggableBlocks?: boolean
  /** Opt-in features: `h1`, `align`, extra `plugins` and `skipInitialization`. */
  features?: RichTextEditorFeatures
  /** Deepest list nesting allowed; must be an integer of at least 1. Defaults to 4. */
  maxListDepth?: number
  /** People for the `@` menu; passing the list enables the mention plugin. */
  mentions?: readonly RichTextMention[]
}

/** Props of `RichTextEditor`. */
export interface RichTextEditorProps {
  /** Accessible name of the editable area. */
  'aria-label': string
  /** Moves the caret to the end of the document on mount. Defaults to `false`. */
  autoFocus?: boolean
  /** Labels of the block types in the block select and the `/` menu; by default in the language of the `LocaleProvider`, or in English. */
  blockLabels?: Readonly<Record<RichTextBlock, string>>
  /** Labels of the drag handle and its menu; only read when the editor is not passed. */
  blockDragLabels?: BlockDragLabels
  /** Accessible name of the block type select in the toolbar. Defaults to "Tipo de bloco". */
  blockTypeLabel?: string
  /** Content rendered inside the editor context, below the content and the floating toolbar. */
  children?: ReactNode
  /** Labels of the extra blocks (callout, code, date, divider, image, table, to-do) in the `/` menu; by default in the language of the `LocaleProvider`, or in English. */
  extraBlockLabels?: Readonly<Record<RichTextExtraBlock, string>>
  /** Class names for the editor root. */
  className?: string
  /** Class names for the editable area. */
  contentClassName?: string
  /** Initial document, read once; ignored when `editor` is passed. */
  defaultValue?: RichTextValue
  /** Adds a drag handle to top-level blocks and lets Escape select the current block. Defaults to `false`. */
  draggableBlocks?: boolean
  /** Editor created with `useRichTextEditor`; when omitted the component creates and owns one. */
  editor?: RichTextEditorInstance
  /** Opt-in features; ignored when `editor` is passed. */
  features?: RichTextEditorFeatures
  /** Shows the toolbar over the selected text. Defaults to `true`; it never shows when `readOnly`. */
  floatingToolbar?: boolean
  /** Extra buttons appended to the floating toolbar after a separator. */
  floatingToolbarActions?: ReactNode
  /** Mark buttons the floating toolbar shows; defaults to all marks. */
  floatingToolbarMarks?: readonly RichTextMark[]
  /** Texts of the to-do checkbox and of the table resize handle. Each one is by default in the language of the `LocaleProvider`, or in English. */
  contentLabels?: Partial<RichTextContentLabels>
  /** BCP 47 locale of the date blocks. Defaults to the tag of the `LocaleProvider`, or `en-US`. */
  locale?: string
  /** Labels of the link button and its popover; by default in the language of the `LocaleProvider`, or in English. */
  linkLabels?: LinkButtonLabels
  /** Labels of the mark buttons (bold, italic and so on); by default in the language of the `LocaleProvider`, or in English. */
  markLabels?: Readonly<Record<RichTextMark, string>>
  /** Deepest list nesting allowed; ignored when `editor` is passed. Defaults to 4. */
  maxListDepth?: number
  /** Text shown in the `@` menu when no person matches. Defaults to "Nobody with that name". */
  mentionEmptyLabel?: string
  /** Accessible name of the `@` menu. Defaults to "Pessoas". */
  mentionLabel?: string
  /** People for the `@` menu; the menu exists only when this is passed. */
  mentions?: readonly RichTextMention[]
  /** Called when the caret leaves through the start: ArrowUp on the first line or Backspace at the start of a first paragraph. */
  onExitStart?: () => void
  /** Called with `true` when the focus enters the editor and with `false` when it leaves, to save the text or to hold a newer version of it. The toolbars, the menus and the popovers of the editor count as inside. Not called when `readOnly`. */
  onFocusChange?: (focused: boolean) => void
  /** Opens the consumer's image picker and resolves to the chosen image, or `null` to cancel; the image option in the `/` menu exists only when this is passed. */
  onPickImage?: () => Promise<RichTextImage | null>
  /** Called with the new document after each change, without node ids; skipped while a `/` or `@` menu is open. */
  onValueChange?: (value: RichTextValue) => void
  /** Label of the paragraph option in the block select and the `/` menu. Defaults to "Texto". */
  paragraphLabel?: string
  /** Text shown while the document is empty; hidden when `readOnly`. */
  placeholder?: string
  /** Makes the document non-editable and hides the floating toolbar. Defaults to `false`. */
  readOnly?: boolean
  /** Ref to the handle with the editor instance and `focusStart`. */
  ref?: Ref<RichTextEditorHandle>
  /** Text shown in the `/` menu when no block matches. Defaults to "Nenhum bloco com esse nome". */
  slashMenuEmptyLabel?: string
  /** Accessible name of the `/` menu. Defaults to "Blocos". */
  slashMenuLabel?: string
  /** Fixed toolbar rendered inside the editor context, above the content. */
  toolbar?: ReactNode
  /** Accessible name of the floating toolbar. Defaults to "Formatting". */
  toolbarLabel?: string
}

/** Default deepest list nesting, used when `maxListDepth` is not set. */
export const defaultMaxListDepth = 4

type PlaceholderProps = Parameters<
  NonNullable<PlateContentProps['renderPlaceholder']>
>[0]

function renderPlaceholder({
  attributes,
  children,
}: PlaceholderProps): ReactElement {
  return (
    <span
      {...attributes}
      aria-hidden="true"
      className="text-muted-foreground"
      style={{ ...attributes.style, opacity: 1 }}
    >
      {children}
    </span>
  )
}

function domCaret(
  editor: SlateEditor,
): { range: TRange; rect: DOMRect } | null {
  const domSelection = editor.api
    .toDOMNode(editor)
    ?.ownerDocument.getSelection()
  if (!domSelection || domSelection.rangeCount === 0) return null
  const range = editor.api.toSlateRange(domSelection, {
    exactMatch: false,
    suppressThrow: true,
  })
  if (!range || RangeApi.isExpanded(range)) return null
  const domRange = domSelection.getRangeAt(0)
  const rect = domRange.getClientRects()[0] ?? domRange.getBoundingClientRect()
  return { range, rect }
}

export function withoutSlashInput(
  onValueChange?: (value: RichTextValue) => void,
) {
  return ({ value }: { value: RichTextValue }) => {
    if (!hasTriggerInput(value))
      onValueChange?.(stripRichTextNodeIds(value) as RichTextValue)
  }
}

function atDocumentStart(editor: SlateEditor, range: TRange): boolean {
  const start = editor.api.start([])
  return start !== undefined && PointApi.equals(range.anchor, start)
}

function onFirstLine(
  editor: SlateEditor,
  range: TRange,
  caret: DOMRect,
): boolean {
  if (range.anchor.path[0] !== 0) return false
  const first = editor.children[0]
  const block = first && editor.api.toDOMNode(first)?.getBoundingClientRect()
  if (!block || caret.height === 0) return false
  return caret.top < block.top + caret.height
}

type EditorContentProps = Required<
  Pick<
    RichTextEditorProps,
    | 'aria-label'
    | 'blockLabels'
    | 'extraBlockLabels'
    | 'mentionEmptyLabel'
    | 'mentionLabel'
    | 'paragraphLabel'
    | 'slashMenuEmptyLabel'
    | 'slashMenuLabel'
  >
> &
  Pick<
    RichTextEditorProps,
    | 'autoFocus'
    | 'contentClassName'
    | 'mentions'
    | 'onExitStart'
    | 'onPickImage'
    | 'placeholder'
  > & {
    selectableBlocks: boolean
    toolbarRef: RefObject<HTMLDivElement | null>
  }

function EditorContent({
  'aria-label': ariaLabel,
  autoFocus,
  blockLabels,
  contentClassName,
  extraBlockLabels,
  mentionEmptyLabel,
  mentionLabel,
  mentions,
  onExitStart,
  onPickImage,
  paragraphLabel,
  placeholder,
  selectableBlocks,
  slashMenuEmptyLabel,
  slashMenuLabel,
  toolbarRef,
}: EditorContentProps): ReactElement {
  const editor = useEditorRef()
  const readOnly = useEditorReadOnly()
  useEffect(() => {
    if (autoFocus) editor.tf.focus({ edge: 'endEditor' })
  }, [autoFocus, editor])
  const options = useMemo(
    () =>
      slashMenuOptions({
        ...blockLabels,
        ...extraBlockLabels,
        p: paragraphLabel,
      }).filter((option) => option.block !== 'image' || onPickImage),
    [blockLabels, extraBlockLabels, onPickImage, paragraphLabel],
  )
  const slashMenu = useSlashMenu({
    id: useId(),
    onSelect: (current, input, option) => {
      if (option.block !== 'image') {
        applySlashMenuOption(current, input, option.block as SlashMenuBlock)
        return
      }
      current.tf.removeNodes({ at: input.path })
      onPickImage?.().then((image: RichTextImage | null) => {
        if (image) insertImage(current, image)
        current.tf.focus()
      })
    },
    options,
  })
  const mentionOptions = useMemo<SlashMenuOption[]>(
    () =>
      (mentions ?? []).map((mention) => ({
        ...(mention.avatar ? { avatar: mention.avatar } : {}),
        block: mention.id,
        icon: AtIcon,
        keywords: [],
        label: mention.label,
      })),
    [mentions],
  )
  const mentionMenu = useSlashMenu({
    id: useId(),
    inputType: MENTION_INPUT_TYPE,
    onSelect: (current, input, option) => {
      current.tf.removeNodes({ at: input.path })
      current.tf.insertNodes(
        {
          children: [{ text: '' }],
          type: MENTION_TYPE,
          value: option.label,
          ...(option.avatar ? { avatar: option.avatar } : {}),
        },
        { select: true },
      )
      current.tf.insertText(' ')
    },
    options: mentionOptions,
  })
  const activeMenu = mentionMenu.open ? mentionMenu : slashMenu

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.nativeEvent.isComposing) return
    if (mentionMenu.onKeyDown(event)) return
    if (slashMenu.onKeyDown(event)) return
    if (event.key === 'Escape' && selectableBlocks) {
      if (selectCurrentBlock(editor)) event.preventDefault()
      return
    }
    if (event.key === 'F10' && event.altKey) {
      const first = toolbarRef.current?.querySelector<HTMLElement>(
        '[data-slot=toolbar-button]',
      )
      if (!first) return
      event.preventDefault()
      first.focus()
      return
    }
    if (!onExitStart || (event.key !== 'ArrowUp' && event.key !== 'Backspace'))
      return
    const caret = domCaret(editor)
    if (!caret) return
    if (
      event.key === 'ArrowUp' &&
      onFirstLine(editor, caret.range, caret.rect)
    ) {
      event.preventDefault()
      onExitStart()
      return
    }
    if (
      event.key === 'Backspace' &&
      editor.children[0]?.type === 'p' &&
      atDocumentStart(editor, caret.range)
    ) {
      event.preventDefault()
      onExitStart()
    }
  }

  return (
    <>
      <PlateContent
        aria-activedescendant={readOnly ? undefined : activeMenu.activeId}
        aria-controls={activeMenu.open && !readOnly ? activeMenu.id : undefined}
        aria-label={ariaLabel}
        {...(readOnly ? {} : { 'aria-placeholder': placeholder })}
        className={cn(
          'w-full text-base text-foreground outline-none',
          contentClassName,
        )}
        data-slot="rich-text-editor-content"
        onBlur={(event) => {
          slashMenu.onBlur(event)
          mentionMenu.onBlur(event)
        }}
        onKeyDown={handleKeyDown}
        {...(readOnly ? {} : { placeholder })}
        {...(readOnly ? { role: 'document' } : {})}
        renderPlaceholder={renderPlaceholder}
      />
      <SlashMenu
        emptyLabel={slashMenuEmptyLabel}
        label={slashMenuLabel}
        menu={slashMenu}
      />
      <SlashMenu
        emptyLabel={mentionEmptyLabel}
        label={mentionLabel}
        menu={mentionMenu}
      />
    </>
  )
}

/**
 * Creates the Plate editor that `RichTextEditor` renders, for callers that need the instance outside it.
 * Pass the result as `editor`; `mentions` and `draggableBlocks` must also be passed to the component.
 */
export function useRichTextEditor({
  blockDragLabels: blockDragLabelsProp,
  defaultValue,
  draggableBlocks = false,
  features,
  maxListDepth = defaultMaxListDepth,
  mentions,
}: Readonly<RichTextEditorOptions> = {}): RichTextEditorInstance {
  const texts = usePatternTexts('richTextEditor', defaultRichTextEditorTexts)
  const blockDragLabels = blockDragLabelsProp ?? texts.blockDrag
  return usePlateEditor({
    ...richTextEditorOptions(
      maxListDepth,
      mentions !== undefined,
      draggableBlocks ? blockDragLabels : undefined,
      features,
    ),
    ...(defaultValue ? { value: defaultValue } : {}),
  })
}

type EditorViewProps = Omit<RichTextEditorProps, 'editor'> & {
  editor: RichTextEditorInstance
}

function RichTextEditorView({
  'aria-label': ariaLabel,
  autoFocus = false,
  blockLabels: blockLabelsProp,
  blockTypeLabel: blockTypeLabelProp,
  children,
  className,
  contentClassName,
  contentLabels,
  draggableBlocks = false,
  editor,
  extraBlockLabels: extraBlockLabelsProp,
  floatingToolbar = true,
  floatingToolbarActions,
  floatingToolbarMarks,
  linkLabels: linkLabelsProp,
  locale: localeProp,
  markLabels: markLabelsProp,
  mentionEmptyLabel: mentionEmptyLabelProp,
  mentionLabel: mentionLabelProp,
  mentions,
  onExitStart,
  onFocusChange,
  onPickImage,
  onValueChange,
  paragraphLabel: paragraphLabelProp,
  placeholder,
  readOnly = false,
  ref,
  slashMenuEmptyLabel: slashMenuEmptyLabelProp,
  slashMenuLabel: slashMenuLabelProp,
  toolbar,
  toolbarLabel: toolbarLabelProp,
}: Readonly<EditorViewProps>): ReactElement {
  const texts = usePatternTexts('richTextEditor', defaultRichTextEditorTexts)
  const blockLabels = blockLabelsProp ?? texts.blocks
  const blockTypeLabel = blockTypeLabelProp ?? texts.blockType
  const extraBlockLabels = extraBlockLabelsProp ?? texts.extraBlocks
  const linkLabels = linkLabelsProp ?? texts.link
  const locale = useLocaleTag(localeProp)
  const markLabels = markLabelsProp ?? texts.marks
  const mentionEmptyLabel = mentionEmptyLabelProp ?? texts.noPeople
  const mentionLabel = mentionLabelProp ?? texts.people
  const paragraphLabel = paragraphLabelProp ?? texts.paragraph
  const slashMenuEmptyLabel = slashMenuEmptyLabelProp ?? texts.noBlocks
  const slashMenuLabel = slashMenuLabelProp ?? texts.slashMenu
  const toolbarLabel = toolbarLabelProp ?? texts.toolbar
  const toolbarRef = useRef<HTMLDivElement>(null)
  const focusHandlers = useFocusChange(readOnly ? undefined : onFocusChange)
  const contentContext = useMemo(
    () => ({ labels: { ...texts.content, ...contentLabels }, locale }),
    [contentLabels, locale, texts],
  )

  useImperativeHandle(ref, () => ({
    editor,
    focusStart: () => editor.tf.focus({ at: [], edge: 'start' }),
  }))

  return (
    <RichTextContentContext value={contentContext}>
      <Plate
        editor={editor}
        onValueChange={withoutSlashInput(onValueChange)}
        readOnly={readOnly}
      >
        <div
          className={cn('w-full', className)}
          data-slot="rich-text-editor"
          {...focusHandlers}
        >
          {toolbar}
          <EditorContent
            aria-label={ariaLabel}
            autoFocus={autoFocus}
            blockLabels={blockLabels}
            extraBlockLabels={extraBlockLabels}
            mentionEmptyLabel={mentionEmptyLabel}
            mentionLabel={mentionLabel}
            paragraphLabel={paragraphLabel}
            selectableBlocks={draggableBlocks}
            slashMenuEmptyLabel={slashMenuEmptyLabel}
            slashMenuLabel={slashMenuLabel}
            toolbarRef={toolbarRef}
            {...(contentClassName ? { contentClassName } : {})}
            {...(mentions ? { mentions } : {})}
            {...(onExitStart ? { onExitStart } : {})}
            {...(onPickImage ? { onPickImage } : {})}
            {...(placeholder ? { placeholder } : {})}
          />
          {floatingToolbar && !readOnly ? (
            <FloatingToolbar
              actions={floatingToolbarActions}
              blockLabels={blockLabels}
              blockTypeLabel={blockTypeLabel}
              label={toolbarLabel}
              linkLabels={linkLabels}
              markLabels={markLabels}
              paragraphLabel={paragraphLabel}
              toolbarRef={toolbarRef}
              {...(floatingToolbarMarks ? { marks: floatingToolbarMarks } : {})}
            />
          ) : null}
          {children}
        </div>
      </Plate>
    </RichTextContentContext>
  )
}

function OwnedRichTextEditor({
  blockDragLabels,
  defaultValue,
  draggableBlocks,
  features,
  maxListDepth,
  mentions,
  ...props
}: Readonly<Omit<RichTextEditorProps, 'editor'>>): ReactElement {
  const editor = useRichTextEditor({
    ...(blockDragLabels ? { blockDragLabels } : {}),
    ...(defaultValue ? { defaultValue } : {}),
    ...(draggableBlocks === undefined ? {} : { draggableBlocks }),
    ...(features ? { features } : {}),
    ...(maxListDepth === undefined ? {} : { maxListDepth }),
    ...(mentions ? { mentions } : {}),
  })
  return (
    <RichTextEditorView
      {...props}
      {...(draggableBlocks === undefined ? {} : { draggableBlocks })}
      editor={editor}
      {...(mentions ? { mentions } : {})}
    />
  )
}

/**
 * Notion-style rich text editor with a floating toolbar, a `/` block menu and optional `@` mentions and drag handles.
 * It owns its editor unless `editor` is passed.
 */
export function RichTextEditor({
  editor,
  ...props
}: Readonly<RichTextEditorProps>): ReactElement {
  return editor ? (
    <RichTextEditorView {...props} editor={editor} />
  ) : (
    <OwnedRichTextEditor {...props} />
  )
}
