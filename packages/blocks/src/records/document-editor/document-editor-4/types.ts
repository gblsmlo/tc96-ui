import type {
  RichTextContentLabels,
  RichTextValue,
} from '@tc96/patterns/rich-text-editor'
import type { Awareness } from 'y-protocols/awareness'
import type * as Y from 'yjs'

export type DocumentEditor4Color =
  'chart-1' | 'chart-2' | 'chart-3' | 'chart-4' | 'chart-5' | 'primary'

export type DocumentEditor4Status = 'editing' | 'idle' | 'viewing'

export interface DocumentEditor4User {
  color: DocumentEditor4Color
  id: string
  name: string
}

export interface DocumentEditor4Room {
  awareness: Awareness
  connect?: () => Promise<void> | void
  disconnect?: () => void
  doc: Y.Doc
}

export interface DocumentEditor4Message {
  author: DocumentEditor4User
  body: string
  createdAt: number
  id: string
}

export interface DocumentEditor4Thread {
  anchored: boolean
  createdAt: number
  id: string
  messages: DocumentEditor4Message[]
  quote: string
  resolved: boolean
  resolvedBy?: DocumentEditor4User
}

export interface DocumentEditor4Labels {
  /** Texts of the to-do checkbox and of the table resize handle; each one defaults to English. */
  content?: Partial<RichTextContentLabels>
  blocks: { blockquote: string; h2: string; h3: string }
  comments: {
    cancel: string
    composer: string
    empty: string
    list: string
    new: string
    newThread: string
    open: string
    openThread: (quote: string) => string
    reopen: string
    reopened: string
    replies: (count: number) => string
    reply: string
    replyComposer: string
    resolve: string
    resolved: string
    resolvedBadge: string
    send: string
    showResolved: string
    thread: string
    undo: string
    unanchored: string
  }
  editor: string
  online: {
    label: string
    merged: (names: string[]) => string
    offline: (queued: number) => string
    synced: string
  }
  presence: {
    follow: (name: string) => string
    following: (name: string) => string
    group: string
    person: (name: string, status: string) => string
    status: Record<DocumentEditor4Status, string>
    stopFollowing: string
    summary: (counts: Record<DocumentEditor4Status, number>) => string
    you: string
  }
  placeholder: string
  slashMenu: string
  slashMenuEmpty: string
  title: string
  tools: {
    blockType: string
    bulletList: string
    comment: string
    format: string
    numberedList: string
    paragraph: string
  }
}

export type DocumentEditor4LabelsInput = {
  [
    Key in keyof DocumentEditor4Labels
  ]?: DocumentEditor4Labels[Key] extends string
    ? string
    : Partial<DocumentEditor4Labels[Key]>
}

export interface DocumentEditor4Props {
  /** Merged into the root classes. */
  className?: string
  /**
   * The initial document; the editor owns it afterwards and reports changes through `onChange`.
   */
  defaultValue?: RichTextValue
  /** BCP 47 locale of the dates and times. Defaults to `en-US`. */
  locale?: string
  /** Overrides the texts of the block, merged group by group. */
  labels?: DocumentEditor4LabelsInput
  /** Clock used to stamp comments; defaults to `Date.now`. */
  now?: () => number
  /** Called with every comment thread whenever they change. */
  onCommentsChange?: (threads: DocumentEditor4Thread[]) => void
  /**
   * The collaboration room: a Yjs document and awareness. The block never opens a connection on its own.
   */
  room: DocumentEditor4Room
  /** The local person, shown in presence and stamped on comments. */
  user: DocumentEditor4User
}
