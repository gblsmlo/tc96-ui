import {
  CaretDownIcon,
  CodeIcon,
  ColumnsPlusRightIcon,
  CopyIcon,
  EyeIcon,
  KeyboardIcon,
  ListBulletsIcon,
  PencilSimpleIcon,
  RowsPlusBottomIcon,
  TableIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { Editor3 as Editor3Block } from '@tc96/blocks/application/editor/editor-3'
import {
  Editor4 as Editor4Block,
  createLocalRoom,
} from '@tc96/blocks/application/editor/editor-4'
import { Editor5 as Editor5Block } from '@tc96/blocks/application/editor/editor-5'
import { copyToClipboard } from '@tc96/core/helpers/clipboard'
import {
  richTextStats,
  richTextToHtml,
  richTextToPlainText,
} from '@tc96/core/helpers/rich-text'
import {
  editor1Labels,
  editor2Labels,
  editor3Labels,
  editor4Labels,
  editor5Labels,
} from '@tc96/locales/pt-BR/blocks/application/editor'
import {
  addTableColumn,
  addTableRow,
  EditorTitle,
  hasTableHeaderRow,
  isInTable,
  removeTable,
  removeTableColumn,
  removeTableRow,
  RichTextAlignButton,
  RichTextBlockButton,
  RichTextBlockSelect,
  RichTextEditor,
  RichTextExtraBlockButton,
  RichTextHistoryButton,
  RichTextLinkButton,
  RichTextMarkButton,
  RichTextToolbar,
  type RichTextValue,
  toggleTableHeaderRow,
  useRichTextEditor,
} from '@tc96/patterns'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@tc96/primitives/alert-dialog'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Kbd, KbdGroup } from '@tc96/primitives/kbd'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import {
  Popover,
  PopoverClose,
  PopoverPopup,
  PopoverTrigger,
} from '@tc96/primitives/popover'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { ToastProvider, toastManager } from '@tc96/primitives/toast'
import { Toggle } from '@tc96/primitives/toggle'
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from '@tc96/primitives/toolbar'
import { Tooltip, TooltipPopup, TooltipTrigger } from '@tc96/primitives/tooltip'
import { cn } from '@tc96/utils'
import { NodeApi } from 'platejs'
import {
  useEditorReadOnly,
  useEditorRef,
  useEditorSelector,
} from 'platejs/react'
import { type MouseEvent, useEffect, useRef, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { launch, launchBrief } from './fixtures/editor-1.ts'
import { pageSettings, people, playbook } from './fixtures/editor-2.ts'
import {
  contractValue,
  redlineAuthor,
  redlineAuthors,
  redlineTime,
} from './fixtures/editor-3.ts'
import {
  localUser,
  specScript,
  specValue,
  teammateUsers,
} from './fixtures/editor-4.ts'
import {
  rolloutAuthor,
  rolloutTime,
  rolloutValue,
} from './fixtures/editor-5.ts'
import { plannerData } from './fixtures/planner-data-texts.ts'

/** Pages where a person or a team writes: a document, a wiki page, a contract under review, a shared specification and a plan with an assistant. */
const meta = preview.meta({
  component: RichTextEditor,
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  title: 'Blocks/Application/Editor',
})

/** For one document a person writes on a page of its own: title, fixed toolbar, read-only mode, copy, clear and the save state. */
export const Editor1 = meta.story({
  args: {
    'aria-label': editor1Labels.document,
    blockLabels: {
      blockquote: editor1Labels.quote,
      h2: editor1Labels.blocks.h2,
      h3: editor1Labels.blocks.h3,
      ol: editor1Labels.numberedList,
      ul: editor1Labels.bulletList,
    },
    linkLabels: editor1Labels.link,
    onValueChange: fn(),
    paragraphLabel: editor1Labels.blocks.paragraph,
    placeholder: editor1Labels.placeholder,
  },
  name: 'Editor1',
  render: function Render({ onValueChange, ...args }) {
    const editor = useRichTextEditor({
      defaultValue: launchBrief,
      features: { align: true, h1: true },
    })
    const [stats, setStats] = useState(() => richTextStats(launchBrief))
    const [saveState, setSaveState] = useState<'saved' | 'unsaved'>('saved')
    const [readOnly, setReadOnly] = useState(false)
    const [title, setTitle] = useState(launch.title)
    const [confirmingClear, setConfirmingClear] = useState(false)
    const saveTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

    useEffect(() => () => clearTimeout(saveTimer.current), [])

    const saveLater = (value: RichTextValue) => {
      setStats(richTextStats(value))
      setSaveState('unsaved')
      clearTimeout(saveTimer.current)
      saveTimer.current = setTimeout(() => {
        onValueChange?.(value)
        setSaveState('saved')
      }, 800)
    }

    const copy = (content: string, done: string) => {
      void copyToClipboard(content)
      toastManager.add({ title: done })
    }

    const clear = () => {
      const cleared = structuredClone(editor.children)
      editor.tf.setValue([{ children: [{ text: '' }], type: 'p' }])
      const toast = toastManager.add({
        actionProps: {
          children: editor1Labels.clear.restore,
          onClick: () => {
            editor.tf.setValue(cleared)
            toastManager.close(toast)
          },
        },
        title: editor1Labels.clear.done,
      })
    }

    return (
      <ToastProvider
        position="bottom-center"
        viewportProps={{ 'aria-label': editor1Labels.notifications }}
      >
        <RichTextEditor
          {...args}
          className="mx-auto max-w-4xl bg-background"
          contentClassName="min-h-96 px-6 pt-2 pb-12"
          editor={editor}
          floatingToolbar={false}
          onValueChange={saveLater}
          readOnly={readOnly}
          toolbar={
            <>
              <Stack
                align="center"
                className="sticky top-0 z-10 bg-background px-3 py-2"
                direction="row"
              >
                {readOnly ? null : (
                  <RichTextToolbar
                    aria-label={editor1Labels.toolbar}
                    className="min-w-0 flex-1 flex-nowrap overflow-x-auto"
                  >
                    <ToolbarGroup>
                      <RichTextHistoryButton
                        action="undo"
                        label={editor1Labels.history.undo}
                      />
                      <RichTextHistoryButton
                        action="redo"
                        label={editor1Labels.history.redo}
                      />
                    </ToolbarGroup>
                    <ToolbarSeparator />
                    <RichTextBlockSelect
                      blockLabels={editor1Labels.blocks}
                      blocks={['h1', 'h2', 'h3']}
                      label={editor1Labels.blockType}
                      paragraphLabel={editor1Labels.blocks.paragraph}
                    />
                    <ToolbarSeparator />
                    <ToolbarGroup>
                      <RichTextMarkButton
                        label={editor1Labels.marks.bold}
                        mark="bold"
                      />
                      <RichTextMarkButton
                        label={editor1Labels.marks.italic}
                        mark="italic"
                      />
                      <RichTextMarkButton
                        label={editor1Labels.marks.underline}
                        mark="underline"
                      />
                      <RichTextMarkButton
                        label={editor1Labels.marks.strikethrough}
                        mark="strikethrough"
                      />
                      <RichTextMarkButton
                        label={editor1Labels.marks.code}
                        mark="code"
                      />
                      <RichTextMarkButton
                        label={editor1Labels.marks.highlight}
                        mark="highlight"
                      />
                      <RichTextLinkButton labels={editor1Labels.link} />
                    </ToolbarGroup>
                    <ToolbarSeparator />
                    <ToolbarGroup>
                      <RichTextBlockButton
                        block="ul"
                        label={editor1Labels.bulletList}
                      />
                      <RichTextBlockButton
                        block="ol"
                        label={editor1Labels.numberedList}
                      />
                      <RichTextExtraBlockButton
                        block="todo"
                        label={editor1Labels.taskList}
                      />
                      <RichTextBlockButton
                        block="blockquote"
                        label={editor1Labels.quote}
                      />
                      <RichTextExtraBlockButton
                        block="code"
                        label={editor1Labels.codeBlock}
                      />
                      <RichTextExtraBlockButton
                        block="hr"
                        label={editor1Labels.divider}
                      />
                    </ToolbarGroup>
                    <ToolbarSeparator />
                    <ToolbarGroup>
                      <RichTextAlignButton
                        alignment="left"
                        label={editor1Labels.align.left}
                      />
                      <RichTextAlignButton
                        alignment="center"
                        label={editor1Labels.align.center}
                      />
                      <RichTextAlignButton
                        alignment="right"
                        label={editor1Labels.align.right}
                      />
                      <RichTextAlignButton
                        alignment="justify"
                        label={editor1Labels.align.justify}
                      />
                    </ToolbarGroup>
                  </RichTextToolbar>
                )}
                <Menu>
                  <MenuTrigger
                    render={
                      <Button className="ms-auto" size="sm" variant="ghost" />
                    }
                  >
                    {readOnly ? (
                      <EyeIcon aria-hidden="true" />
                    ) : (
                      <PencilSimpleIcon aria-hidden="true" />
                    )}
                    {readOnly ? editor1Labels.viewMode : editor1Labels.editMode}
                    <CaretDownIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuRadioGroup
                      onValueChange={(mode) => setReadOnly(mode === 'view')}
                      value={readOnly ? 'view' : 'edit'}
                    >
                      <MenuRadioItem value="edit">
                        {editor1Labels.editMode}
                      </MenuRadioItem>
                      <MenuRadioItem value="view">
                        {editor1Labels.viewMode}
                      </MenuRadioItem>
                    </MenuRadioGroup>
                    <MenuSeparator />
                    <MenuItem
                      onClick={() =>
                        copy(
                          richTextToHtml(editor.children as RichTextValue),
                          editor1Labels.copy.htmlDone,
                        )
                      }
                    >
                      <CodeIcon aria-hidden="true" />
                      {editor1Labels.copy.html}
                    </MenuItem>
                    <MenuItem
                      onClick={() =>
                        copy(
                          richTextToPlainText(editor.children as RichTextValue),
                          editor1Labels.copy.textDone,
                        )
                      }
                    >
                      <CopyIcon aria-hidden="true" />
                      {editor1Labels.copy.text}
                    </MenuItem>
                    <MenuSeparator />
                    <MenuItem
                      disabled={readOnly}
                      onClick={() => setConfirmingClear(true)}
                      variant="destructive"
                    >
                      <TrashIcon aria-hidden="true" />
                      {editor1Labels.clear.confirm}
                    </MenuItem>
                  </MenuPopup>
                </Menu>
              </Stack>
              <Stack className="px-6 pt-6 pb-2" gap="1">
                <Stack align="center" direction="row" gap="3">
                  {readOnly ? (
                    <Text
                      className="min-w-0 flex-1"
                      render={<h1 />}
                      size="2xl"
                      tracking="tight"
                      weight="semibold"
                    >
                      {title || editor1Labels.emptyTitle}
                    </Text>
                  ) : (
                    <EditorTitle
                      className="min-w-0 flex-1"
                      defaultValue={title}
                      emptyLabel={editor1Labels.emptyTitle}
                      label={editor1Labels.titleLabel}
                      onChange={setTitle}
                    />
                  )}
                  <Badge variant="secondary">{launch.status}</Badge>
                </Stack>
                <Text foreground="muted" render={<p />} size="sm">
                  {launch.description}
                </Text>
              </Stack>
            </>
          }
        >
          <Stack
            align="center"
            className="sticky bottom-0 z-10 bg-background px-6 py-2"
            direction="row"
            justify="between"
            render={<footer />}
            wrap
          >
            <Stack
              className="gap-x-3 tabular-nums"
              direction="row"
              gap="0"
              render={<p />}
              wrap
            >
              <Text foreground="muted" size="sm">
                {editor1Labels.words(stats.words)}
              </Text>
              <Text foreground="muted" size="sm">
                {editor1Labels.characters(stats.charactersWithSpaces)}
              </Text>
              <Text foreground="muted" size="sm">
                {editor1Labels.readingTime(stats.readingMinutes)}
              </Text>
              <Text foreground="muted" size="sm">
                {editor1Labels.saveState[saveState]}
              </Text>
            </Stack>
            <Popover>
              <PopoverTrigger render={<Button size="sm" variant="ghost" />}>
                <KeyboardIcon aria-hidden="true" />
                {editor1Labels.shortcuts.trigger}
              </PopoverTrigger>
              <PopoverPopup
                align="end"
                aria-label={editor1Labels.shortcuts.title}
                side="top"
              >
                <Stack className="w-72" gap="4">
                  <Stack
                    aria-label={editor1Labels.shortcuts.shortcutsTitle}
                    render={<section />}
                  >
                    <Text render={<h3 />} size="sm" weight="medium">
                      {editor1Labels.shortcuts.shortcutsTitle}
                    </Text>
                    <Stack className="gap-1.5" gap="0" render={<ul />}>
                      {editor1Labels.shortcuts.shortcutList.map((shortcut) => (
                        <Stack
                          align="center"
                          direction="row"
                          gap="3"
                          justify="between"
                          key={shortcut.id}
                          render={<li />}
                        >
                          <Text size="sm">{shortcut.label}</Text>
                          <KbdGroup>
                            {shortcut.keys.map((key) => (
                              <Kbd key={key}>{key}</Kbd>
                            ))}
                          </KbdGroup>
                        </Stack>
                      ))}
                    </Stack>
                  </Stack>
                  <Stack
                    aria-label={editor1Labels.shortcuts.markdownTitle}
                    render={<section />}
                  >
                    <Text render={<h3 />} size="sm" weight="medium">
                      {editor1Labels.shortcuts.markdownTitle}
                    </Text>
                    <Stack className="gap-1.5" gap="0" render={<ul />}>
                      {editor1Labels.shortcuts.markdownRules.map((rule) => (
                        <Stack
                          align="center"
                          direction="row"
                          gap="3"
                          justify="between"
                          key={rule.id}
                          render={<li />}
                        >
                          <Text size="sm">{rule.label}</Text>
                          <KbdGroup>
                            <Kbd>{rule.syntax}</Kbd>
                            <Kbd>{editor1Labels.shortcuts.spaceKey}</Kbd>
                          </KbdGroup>
                        </Stack>
                      ))}
                    </Stack>
                  </Stack>
                </Stack>
              </PopoverPopup>
            </Popover>
          </Stack>
        </RichTextEditor>
        <AlertDialog onOpenChange={setConfirmingClear} open={confirmingClear}>
          <AlertDialogPopup>
            <AlertDialogHeader>
              <AlertDialogTitle>{editor1Labels.clear.title}</AlertDialogTitle>
              <AlertDialogDescription>
                {editor1Labels.clear.description}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
                {editor1Labels.clear.cancel}
              </AlertDialogClose>
              <AlertDialogClose
                onClick={clear}
                render={<Button size="sm" variant="destructive" />}
              >
                {editor1Labels.clear.confirm}
              </AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogPopup>
        </AlertDialog>
      </ToastProvider>
    )
  },
})

function TableBar() {
  const editor = useEditorRef()
  const readOnly = useEditorReadOnly()
  const inTable = useEditorSelector((current) => isInTable(current), [])
  const header = useEditorSelector((current) => hasTableHeaderRow(current), [])
  const [confirming, setConfirming] = useState(false)

  const run = (action: () => void) => () => {
    action()
    editor.tf.focus()
  }
  const keepSelection = (event: MouseEvent) => event.preventDefault()

  if (readOnly || (!inTable && !confirming)) return null

  return (
    <>
      <Toolbar aria-label={editor2Labels.tableBar} className="my-2 flex-wrap">
        <ToolbarGroup>
          <TableIcon aria-hidden="true" className="mx-1.5 size-4 opacity-60" />
          <ToolbarButton
            onClick={run(() => addTableRow(editor, 'after'))}
            onMouseDown={keepSelection}
            render={<Button size="sm" variant="ghost" />}
          >
            <RowsPlusBottomIcon aria-hidden="true" />
            {editor2Labels.tableAddRow}
          </ToolbarButton>
          <ToolbarButton
            onClick={run(() => addTableColumn(editor, 'after'))}
            onMouseDown={keepSelection}
            render={<Button size="sm" variant="ghost" />}
          >
            <ColumnsPlusRightIcon aria-hidden="true" />
            {editor2Labels.tableAddColumn}
          </ToolbarButton>
          <ToolbarButton
            aria-pressed={header}
            onClick={run(() => toggleTableHeaderRow(editor))}
            onMouseDown={keepSelection}
            render={<Button size="sm" variant="ghost" />}
          >
            {editor2Labels.tableHeader}
          </ToolbarButton>
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup>
          <ToolbarButton
            onClick={run(() => removeTableRow(editor))}
            onMouseDown={keepSelection}
            render={<Button size="sm" variant="ghost" />}
          >
            {editor2Labels.tableRemoveRow}
          </ToolbarButton>
          <ToolbarButton
            onClick={run(() => removeTableColumn(editor))}
            onMouseDown={keepSelection}
            render={<Button size="sm" variant="ghost" />}
          >
            {editor2Labels.tableRemoveColumn}
          </ToolbarButton>
          <ToolbarButton
            onClick={() => setConfirming(true)}
            onMouseDown={keepSelection}
            render={<Button size="sm" variant="ghost" />}
          >
            <TrashIcon aria-hidden="true" />
            {editor2Labels.tableRemove}
          </ToolbarButton>
        </ToolbarGroup>
      </Toolbar>
      <AlertDialog onOpenChange={setConfirming} open={confirming}>
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {editor2Labels.tableRemoveTitle}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {editor2Labels.tableRemoveDescription}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button size="sm" variant="outline" />}>
              {editor2Labels.tableRemoveCancel}
            </AlertDialogClose>
            <AlertDialogClose
              onClick={run(() => removeTable(editor))}
              render={<Button size="sm" variant="destructive" />}
            >
              {editor2Labels.tableRemoveConfirm}
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  )
}

/** For a wiki page a team keeps up to date: mentions, tables, an outline of the headings and the settings of the page. */
export const Editor2 = meta.story({
  args: {
    'aria-label': editor2Labels.editor,
    blockLabels: editor2Labels.blockKinds,
    mentionEmptyLabel: editor2Labels.mentionEmpty,
    mentionLabel: editor2Labels.mention,
    mentions: people,
    onValueChange: fn(),
    paragraphLabel: editor2Labels.blockKinds.p,
    placeholder: editor2Labels.placeholder,
    slashMenuEmptyLabel: editor2Labels.slashMenuEmpty,
    slashMenuLabel: editor2Labels.slashMenu,
  },
  name: 'Editor2',
  render: function Render({ onValueChange, ...args }) {
    const editor = useRichTextEditor({
      defaultValue: playbook,
      features: { h1: true },
      mentions: people,
    })
    const [page, setPage] = useState(playbook)
    const [saveState, setSaveState] = useState<'saved' | 'saving'>('saved')
    const [settings, setSettings] = useState({
      fullWidth: false,
      locked: false,
      smallText: false,
    })
    const saveTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

    useEffect(() => () => clearTimeout(saveTimer.current), [])

    const saveLater = (value: RichTextValue) => {
      setPage(value)
      setSaveState('saving')
      clearTimeout(saveTimer.current)
      saveTimer.current = setTimeout(() => {
        onValueChange?.(value)
        setSaveState('saved')
      }, 800)
    }

    const headings = page
      .map((node, index) => ({
        index,
        text: NodeApi.string(node).trim(),
        type: node.type,
      }))
      .filter(({ text, type }) => text && (type === 'h2' || type === 'h3'))

    const jumpTo = (index: number) => {
      const heading = editor.children[index]
      if (heading)
        editor.api
          .toDOMNode(heading)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    return (
      <RichTextEditor
        {...args}
        className={cn(
          'relative mx-auto',
          settings.fullWidth ? 'max-w-none' : 'max-w-4xl',
        )}
        contentClassName={cn(
          'min-h-96 px-6 pt-10 pb-24 sm:px-12 lg:pe-16',
          settings.smallText && 'text-sm',
        )}
        editor={editor}
        onValueChange={saveLater}
        readOnly={settings.locked}
        toolbar={
          <>
            <Stack
              align="center"
              className="min-h-10 px-4 py-1"
              direction="row"
            >
              <Popover>
                <PopoverTrigger
                  aria-label={editor2Labels.outlineTrigger}
                  render={
                    <Button
                      className="lg:hidden"
                      size="icon-sm"
                      variant="ghost"
                    />
                  }
                >
                  <ListBulletsIcon aria-hidden="true" />
                </PopoverTrigger>
                <PopoverPopup align="start" className="w-64">
                  {headings.length === 0 ? (
                    <Text foreground="muted" render={<p />} size="sm">
                      {editor2Labels.outlineEmpty}
                    </Text>
                  ) : (
                    <Stack
                      aria-label={editor2Labels.outline}
                      className="gap-0.5"
                      gap="0"
                      render={<ul />}
                    >
                      {headings.map((heading) => (
                        <li key={heading.index}>
                          <PopoverClose
                            className={cn(
                              'flex w-full cursor-pointer items-center truncate rounded-md px-2 py-1 text-start text-sm outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring',
                              heading.type === 'h3' &&
                                'ps-5 text-muted-foreground',
                            )}
                            onClick={() => jumpTo(heading.index)}
                          >
                            {heading.text}
                          </PopoverClose>
                        </li>
                      ))}
                    </Stack>
                  )}
                </PopoverPopup>
              </Popover>
              <Text
                className="ms-auto"
                foreground="muted"
                render={<output />}
                size="sm"
              >
                {editor2Labels[saveState]}
              </Text>
              {settings.locked ? (
                <Badge variant="secondary">{editor2Labels.locked}</Badge>
              ) : null}
              {pageSettings.map(({ icon: SettingIcon, id, label }) => (
                <Tooltip key={id}>
                  <TooltipTrigger
                    render={
                      <Toggle
                        aria-label={editor2Labels[label]}
                        onPressedChange={(pressed) =>
                          setSettings({ ...settings, [id]: pressed })
                        }
                        pressed={settings[id]}
                        size="sm"
                      >
                        <SettingIcon aria-hidden="true" />
                      </Toggle>
                    }
                  />
                  <TooltipPopup>{editor2Labels[label]}</TooltipPopup>
                </Tooltip>
              ))}
            </Stack>
            <TableBar />
          </>
        }
      >
        {headings.length > 0 ? (
          <div className="pointer-events-none absolute inset-y-0 inset-e-0 hidden lg:block">
            <nav
              aria-label={editor2Labels.outline}
              className="group/outline pointer-events-auto sticky top-24 ms-auto w-8 rounded-xl border border-transparent p-1 transition-[width] focus-within:w-60 focus-within:border-border focus-within:bg-popover focus-within:shadow-(shadow:--popover-shadow) hover:w-60 hover:border-border hover:bg-popover hover:shadow-(shadow:--popover-shadow)"
            >
              <Stack className="gap-0.5" gap="0" render={<ul />}>
                {headings.map((heading) => (
                  <li key={heading.index}>
                    <Stack
                      align="center"
                      className="w-full cursor-pointer rounded-md px-1.5 py-1 text-start text-muted-foreground outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring"
                      direction="row"
                      onClick={() => jumpTo(heading.index)}
                      render={<button type="button" />}
                    >
                      <Text
                        className={cn(
                          'sr-only min-w-0 flex-1 group-focus-within/outline:not-sr-only group-hover/outline:not-sr-only',
                          heading.type === 'h3' && 'ps-3',
                        )}
                        foreground="inherit"
                        size="sm"
                        truncate
                      >
                        {heading.text}
                      </Text>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'ms-auto h-0.5 shrink-0 rounded-full bg-current opacity-60',
                          heading.type === 'h2' ? 'w-4' : 'w-2',
                        )}
                      />
                    </Stack>
                  </li>
                ))}
              </Stack>
            </nav>
          </div>
        ) : null}
      </RichTextEditor>
    )
  },
})

const redlineHandlers = { onChange: fn(), onDecision: fn(), onExport: fn() }

/** For a contract two sides negotiate: each edit is a suggestion to accept or reject, with the final and the original text one click away. */
export const Editor3 = meta.story({
  name: 'Editor3',
  render: () => (
    <Editor3Block
      {...redlineHandlers}
      author={redlineAuthor}
      authors={redlineAuthors}
      defaultValue={contractValue()}
      formatTime={redlineTime}
      labels={editor3Labels}
    />
  ),
})

const specRoom = createLocalRoom({
  script: specScript,
  teammates: teammateUsers,
})
const specHandlers = { onCommentsChange: fn() }

/** For a document several people write at the same time: who is here, where each caret is and the comments on the text. */
export const Editor4 = meta.story({
  decorators: [
    (Story) => (
      <ToastProvider
        position="bottom-center"
        viewportProps={{ 'aria-label': editor1Labels.notifications }}
      >
        <Story />
      </ToastProvider>
    ),
  ],
  name: 'Editor4',
  render: () => (
    <Editor4Block
      {...specHandlers}
      defaultValue={specValue}
      labels={editor4Labels}
      room={specRoom}
      user={localUser}
    />
  ),
})

const rolloutHandlers = { onChange: fn(), onDecision: fn() }

/** For a text an assistant helps to write: each task answers with suggestions the author accepts or rejects. */
export const Editor5 = meta.story({
  name: 'Editor5',
  render: () => (
    <Editor5Block
      {...rolloutHandlers}
      author={rolloutAuthor}
      defaultValue={rolloutValue()}
      formatTime={rolloutTime}
      labels={editor5Labels}
      plannerData={plannerData}
      stepDelay={0}
    />
  ),
})
