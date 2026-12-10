import type {
  InboxCategory,
  InboxKind,
  InboxPartsOptions,
  InboxReadFilter,
  InboxReceivedFilter,
  InboxSort,
} from './types'

export const inboxCategories = [
  'tasks',
  'deadlines',
  'court',
  'monitoring',
] as const satisfies readonly InboxCategory[]

export const inboxKinds = [
  'task-assigned',
  'task-due',
  'deadline-internal',
  'deadline-fatal',
  'publication',
  'movement',
  'deadline-at-risk',
  'deadline-stalled',
  'failure-opened',
] as const satisfies readonly InboxKind[]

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

export const inboxSorts = [
  'newest',
  'oldest',
  'unread',
] as const satisfies readonly InboxSort[]

export const inboxReadFilters = [
  'unread',
  'read',
] as const satisfies readonly InboxReadFilter[]

export const inboxReceivedFilters = [
  'today',
  'last7',
  'last30',
] as const satisfies readonly InboxReceivedFilter[]

export function inboxKindsOf(
  category: InboxCategory | null,
): readonly InboxKind[] {
  return category ? inboxKindsByCategory[category] : inboxKinds
}

export const inboxCategoryOf = (kind: InboxKind): InboxCategory =>
  inboxCategories.find((category) =>
    (inboxKindsByCategory[category] as readonly InboxKind[]).includes(kind),
  ) ?? 'tasks'

export const inboxDueToneClasses: InboxPartsOptions['dueToneClasses'] = {
  attention:
    'text-warning-foreground in-data-[state=selected]:text-[color-mix(in_srgb,var(--warning-foreground)_90%,var(--foreground))]',
  error: 'font-medium text-destructive-foreground',
  neutral: undefined,
}
