import type {
  RichTextContentLabels,
  RichTextValue,
} from '@tc96/patterns/rich-text-editor'

export type RichTextEditor1CopyFormat = 'html' | 'text'

export type RichTextEditor1SaveState = 'saved' | 'unsaved'

export interface RichTextEditor1Shortcut {
  id: string
  keys: string[]
  label: string
}

export interface RichTextEditor1MarkdownRule {
  id: string
  label: string
  syntax: string
}

export interface RichTextEditor1Labels {
  /** Texts of the to-do checkbox and of the table resize handle; each one defaults to English. */
  content?: Partial<RichTextContentLabels>
  /** Accessible name of the region that announces the toasts. */
  notifications: string
  align: {
    center: string
    justify: string
    left: string
    right: string
  }
  blockType: string
  blocks: {
    h1: string
    h2: string
    h3: string
    paragraph: string
  }
  bulletList: string
  characters: (count: number) => string
  clear: {
    cancel: string
    confirm: string
    description: string
    done: string
    restore: string
    title: string
  }
  codeBlock: string
  copy: {
    html: string
    htmlDone: string
    text: string
    textDone: string
  }
  divider: string
  document: string
  editMode: string
  emptyTitle: string
  history: { redo: string; undo: string }
  link: { apply: string; button: string; remove: string; url: string }
  marks: {
    bold: string
    code: string
    highlight: string
    italic: string
    strikethrough: string
    underline: string
  }
  numberedList: string
  placeholder: string
  quote: string
  readingTime: (minutes: number) => string
  saveState: Record<RichTextEditor1SaveState, string>
  shortcuts: {
    markdownTitle: string
    markdownRules: RichTextEditor1MarkdownRule[]
    shortcutsTitle: string
    shortcutList: RichTextEditor1Shortcut[]
    spaceKey: string
    title: string
    trigger: string
  }
  taskList: string
  titleLabel: string
  toolbar: string
  viewMode: string
  words: (count: number) => string
}

export interface RichTextEditor1Props {
  /** Merged into the root classes. */
  className?: string
  /** Initial edit or view mode when `readOnly` is not controlled. */
  defaultReadOnly?: boolean
  /** Initial title of the document. */
  defaultTitle?: string
  /** The initial document; without it the page starts empty. */
  defaultValue?: RichTextValue
  /** Line under the title. */
  description?: string
  /** BCP 47 locale of the dates and times. Defaults to `en-US`. */
  locale?: string
  /** Overrides the texts of the block. */
  labels?: Partial<RichTextEditor1Labels>
  /** Called with the document after every edit. */
  onChange?: (value: RichTextValue) => void
  /** Called after the document is cleared. */
  onClear?: () => void
  /** Called with the format and the copied content. */
  onCopy?: (format: RichTextEditor1CopyFormat, content: string) => void
  /** Called when the mode changes between edit and view. */
  onReadOnlyChange?: (readOnly: boolean) => void
  /**
   * Called with the document `saveDelay` milliseconds after the last change; without it the footer shows no save state.
   */
  onSave?: (value: RichTextValue) => void
  /** Called with the title when it changes. */
  onTitleChange?: (title: string) => void
  /**
   * Controls the edit or view mode; the toolbar goes away when it is read only.
   */
  readOnly?: boolean
  /** Milliseconds of quiet before `onSave` runs. */
  saveDelay?: number
  /** Text of the status badge beside the title. */
  status?: string
}
