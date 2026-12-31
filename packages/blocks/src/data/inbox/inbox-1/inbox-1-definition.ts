import { emptyValueLabels, propertyLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  inboxCategories,
  inboxKindsByCategory,
  inboxReadFilters,
  inboxReceivedFilters,
  inboxSorts,
} from './inbox-options'
import type { InboxEntry } from './types'

export const inbox1Definition = defineCollection({
  key: 'inbox',
  record: {
    type: collectionType<InboxEntry>(),
    key: 'id',
    label: 'title',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  views: { all: true, items: inboxCategories },
  columns: [
    { id: 'read', size: 52, headerHidden: true, loading: 'none' },
    { id: 'entry', size: 420, loading: 'title' },
    { id: 'area', size: 160, grow: true, loading: 'avatar' },
    { id: 'origin', size: 140, grow: true, loading: 'text' },
    { id: 'reason', size: 220, grow: true, loading: 'text' },
    { id: 'due', size: 180, grow: true, loading: 'text' },
    { id: 'received', size: 120, grow: true, loading: 'text' },
  ],
  sorts: inboxSorts,
  filters: {
    read: { options: inboxReadFilters },
    kind: { options: { by: 'view', map: inboxKindsByCategory } },
    received: { options: inboxReceivedFilters },
  },
  actions: {
    open: { on: 'selection', max: 1, when: { openable: true } },
    markRead: { on: 'selection', when: { read: false } },
  },
  edits: ['read'],
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  selection: true,
  defaults: {
    pageSize: 20,
    sort: { id: 'newest', direction: 'desc' },
  },
  labels: {
    columns: {
      read: 'Read state',
      entry: 'Item',
      area: 'Area',
      origin: 'Source',
      reason: 'Reason',
      due: propertyLabels.dueDate,
      received: 'Received',
    },
    sorts: {
      newest: 'Newest',
      oldest: 'Oldest',
      unread: 'Unread first',
    },
    filters: {
      read: 'Read state',
      kind: 'Reason',
      received: 'Received',
    },
    options: {
      read: {
        unread: 'Unread',
        read: 'Read',
      },
      kind: {
        'deadline-at-risk': 'Deadline at risk',
        'deadline-fatal': 'Final date of the deadline',
        'deadline-internal': 'Internal date of the deadline',
        'deadline-stalled': 'Stalled deadline',
        'failure-opened': 'Monitoring notice',
        movement: 'New case update',
        publication: 'New publication',
        'task-assigned': 'Task assigned to you',
        'task-due': 'Task due soon',
      },
      received: {
        today: 'Today',
        last7: 'Last 7 days',
        last30: 'Last 30 days',
      },
    },
    anyValue: {
      read: 'All',
      kind: 'All',
      received: 'Any date',
    },
    actions: {
      open: 'Open',
      markRead: 'Mark as read',
    },
    views: {
      all: 'All',
      tasks: 'Tasks',
      deadlines: 'Calendar',
      court: 'Legal',
      monitoring: 'Monitoring',
    },
  },
  texts: {
    empty: 'No items in your Inbox.',
    emptyFiltered: 'No items match the chosen filter.',
    errorTitle: 'Could not load the Inbox',
    loading: 'Loading items',
    markError: 'Could not mark the item. Try again.',
    markRead: 'Mark {title} as read',
    markUnread: 'Mark {title} as unread',
    noDue: emptyValueLabels.display(propertyLabels.dueDate),
    noDueMark: '—',
    openRecord: 'Open {label}',
    origins: {
      deadline: 'Deadline',
      monitoring: 'Monitoring',
      movement: 'Case update',
      publication: 'Publication',
      task: 'Task',
    },
    pagination: 'Inbox pagination',
    selectAll: 'Select all items',
    selectRecord: 'Select {label}',
    selectedCount: {
      one: '{count} selected',
      other: '{count} selected',
    },
    selectionActions: 'Actions for the selected items',
    title: 'Inbox',
    toolbar: 'Inbox controls',
    viewCount: {
      one: '{label}, {count} unread',
      other: '{label}, {count} unread',
    },
    viewList: 'Categories',
  },
})
