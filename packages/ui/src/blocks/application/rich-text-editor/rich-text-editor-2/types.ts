import type { RichTextValue } from '@tc96/ui/patterns/rich-text-editor'
import type { ReactNode } from 'react'

export type RichTextEditor2BlockKind =
  | 'blockquote'
  | 'callout'
  | 'code'
  | 'h2'
  | 'h3'
  | 'ol'
  | 'p'
  | 'todo'
  | 'ul'

export interface RichTextEditor2Person {
  id: string
  image?: string
  name: string
  role: string
}

export interface RichTextEditor2Settings {
  fullWidth: boolean
  locked: boolean
  smallText: boolean
}

export interface RichTextEditor2Labels {
  blockKinds: Record<RichTextEditor2BlockKind, string>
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

export interface RichTextEditor2NavbarContext {
  lockBadge: ReactNode
  onSettingChange: (key: keyof RichTextEditor2Settings, value: boolean) => void
  pageMenuItems: ReactNode
  saveStatus: 'saved' | 'saving' | null
  settings: RichTextEditor2Settings
  status: ReactNode
}

export interface RichTextEditor2Props {
  /** Merged into the root classes. */
  className?: string
  /** Initial page settings: full width, locked and small text. */
  defaultSettings?: Partial<RichTextEditor2Settings>
  /**
   * The initial document; the editor owns it afterwards and reports changes through `onChange`.
   */
  defaultValue?: RichTextValue
  /**
   * A node, or a function receiving the context, rendered above the page; the block never renders its own navbar.
   */
  navbar?: ReactNode | ((context: RichTextEditor2NavbarContext) => ReactNode)
  /** Overrides the texts of the block; `blockKinds` merges key by key. */
  labels?: Partial<Omit<RichTextEditor2Labels, 'blockKinds'>> & {
    blockKinds?: Partial<RichTextEditor2Labels['blockKinds']>
  }
  /**
   * Called with the document `saveDelay` milliseconds after the last change.
   */
  onSave?: (value: RichTextValue) => void
  /** Called with the settings whenever one changes. */
  onSettingsChange?: (settings: RichTextEditor2Settings) => void
  /**
   * People offered by the `@` mention menu; without them `@` opens nothing.
   */
  people?: RichTextEditor2Person[]
  /** Milliseconds of quiet before `onSave` runs. */
  saveDelay?: number
}
