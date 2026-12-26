import type { CollectionIcon } from '@tc96/patterns/collection/parts'

export type InboxCategory = 'court' | 'deadlines' | 'monitoring' | 'tasks'

export type InboxKind =
  | 'deadline-at-risk'
  | 'deadline-fatal'
  | 'deadline-internal'
  | 'deadline-stalled'
  | 'failure-opened'
  | 'movement'
  | 'publication'
  | 'task-assigned'
  | 'task-due'

export type InboxOrigin =
  'deadline' | 'monitoring' | 'movement' | 'publication' | 'task'

export type InboxSort = 'newest' | 'oldest' | 'unread'

export type InboxReadFilter = 'read' | 'unread'

export type InboxReceivedFilter = 'last30' | 'last7' | 'today'

export type InboxDueTone = 'attention' | 'error' | 'neutral'

export interface InboxDue {
  label: string
  tone: InboxDueTone
}

export interface InboxEntry {
  due: InboxDue | null
  id: string
  kind: InboxKind
  openable?: boolean
  origin: InboxOrigin
  read: boolean
  reason: string
  received: string
  receivedHint?: string
  title: string
}

export type InboxColumnId =
  'area' | 'due' | 'entry' | 'origin' | 'read' | 'reason' | 'received'

export type InboxActionId = 'markRead' | 'open'

export interface InboxPartsOptions {
  /** Icons of the Area column, keyed by category; a category without one shows its label alone. */
  readonly categoryIcons?: Readonly<
    Partial<Record<InboxCategory, CollectionIcon>>
  >
  /** Classes of each due tone, keyed by tone. */
  readonly dueToneClasses: Readonly<Record<InboxDueTone, string | undefined>>
}
