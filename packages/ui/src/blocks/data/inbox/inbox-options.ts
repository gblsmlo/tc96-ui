import {
  CalendarDotsIcon,
  GavelIcon,
  type Icon,
  ListChecksIcon,
  PulseIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import type {
  InboxCategory,
  InboxDueTone,
  InboxKind,
  InboxReadFilter,
  InboxReceivedFilter,
  InboxSort,
} from './types'

export const inboxCategories: readonly InboxCategory[] = [
  'tasks',
  'deadlines',
  'court',
  'monitoring',
]

export const inboxKinds: readonly InboxKind[] = [
  'task-assigned',
  'task-due',
  'deadline-internal',
  'deadline-fatal',
  'publication',
  'movement',
  'deadline-at-risk',
  'deadline-stalled',
  'failure-opened',
]

export const inboxKindsByCategory = {
  court: ['publication', 'movement'],
  deadlines: [
    'deadline-internal',
    'deadline-fatal',
    'deadline-at-risk',
    'deadline-stalled',
  ],
  monitoring: ['failure-opened'],
  tasks: ['task-assigned', 'task-due'],
} as const satisfies Record<InboxCategory, readonly InboxKind[]>

export const inboxSorts: readonly InboxSort[] = ['newest', 'oldest', 'unread']

export const inboxReadFilters: readonly InboxReadFilter[] = ['unread', 'read']

export const inboxReceivedFilters: readonly InboxReceivedFilter[] = [
  'today',
  'last7',
  'last30',
]

export function inboxKindsOf(
  category: InboxCategory | null,
): readonly InboxKind[] {
  return category ? inboxKindsByCategory[category] : inboxKinds
}

export const inboxCategoryOf = (kind: InboxKind): InboxCategory =>
  inboxCategories.find((category) =>
    (inboxKindsByCategory[category] as readonly InboxKind[]).includes(kind),
  ) ?? 'tasks'

export const inboxCategoryIcons = {
  all: TrayIcon,
  court: GavelIcon,
  deadlines: CalendarDotsIcon,
  monitoring: PulseIcon,
  tasks: ListChecksIcon,
} as const satisfies Record<InboxCategory | 'all', Icon>

export const inboxDueToneClasses = {
  attention:
    'text-warning-foreground in-data-[state=selected]:text-[color-mix(in_srgb,var(--warning-foreground)_90%,var(--foreground))]',
  error: 'font-medium text-destructive-foreground',
  neutral: undefined,
} as const satisfies Record<InboxDueTone, string | undefined>
