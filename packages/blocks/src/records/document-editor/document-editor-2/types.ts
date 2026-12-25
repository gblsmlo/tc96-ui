import type {
  RichTextContentLabels,
  RichTextValue,
} from '@tc96/patterns/rich-text-editor'

export type DocumentEditor2BlockKind =
  'blockquote' | 'callout' | 'code' | 'h2' | 'h3' | 'ol' | 'p' | 'todo' | 'ul'

export interface DocumentEditor2Person {
  id: string
  image?: string
  name: string
  role: string
}

export interface DocumentEditor2Settings {
  fullWidth: boolean
  locked: boolean
  smallText: boolean
}

export interface DocumentEditor2Labels {
  /** Texts of the to-do checkbox and of the table resize handle; each one defaults to English. */
  content?: Partial<RichTextContentLabels>
  blockKinds: Record<DocumentEditor2BlockKind, string>
  editor: string
  fullWidth: string
  locked: string
  lockPage: string
  mention: string
  mentionEmpty: string
  outline: string
  outlineEmpty: string
  outlineTrigger: string
  placeholder: string
  saved: string
  saving: string
  slashMenu: string
  slashMenuEmpty: string
  smallText: string
  tableAddColumn: string
  tableAddRow: string
  tableBar: string
  tableHeader: string
  tableRemove: string
  tableRemoveCancel: string
  tableRemoveColumn: string
  tableRemoveConfirm: string
  tableRemoveDescription: string
  tableRemoveRow: string
  tableRemoveTitle: string
}

export interface DocumentEditor2Props {
  /** Merged into the root classes. */
  className?: string
  /** Initial page settings: full width, locked and small text. */
  defaultSettings?: Partial<DocumentEditor2Settings>
  /**
   * The initial document; the editor owns it afterwards and reports changes through `onChange`.
   */
  defaultValue?: RichTextValue
  /** BCP 47 locale of the dates and times. Defaults to `en-US`. */
  locale?: string
  /** Overrides the texts of the block; `blockKinds` merges key by key. */
  labels?: Partial<Omit<DocumentEditor2Labels, 'blockKinds'>> & {
    blockKinds?: Partial<DocumentEditor2Labels['blockKinds']>
  }
  /**
   * Called with the document `saveDelay` milliseconds after the last change.
   */
  onSave?: (value: RichTextValue) => void
  /** Called with the settings whenever one changes. */
  onSettingsChange?: (settings: DocumentEditor2Settings) => void
  /**
   * People offered by the `@` mention menu; without them `@` opens nothing.
   */
  people?: DocumentEditor2Person[]
  /** Milliseconds of quiet before `onSave` runs. */
  saveDelay?: number
}
