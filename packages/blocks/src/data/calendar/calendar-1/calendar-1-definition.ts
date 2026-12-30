import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import type { CalendarRecord, CalendarReschedule, CalendarSlot } from './types'

const kindLabels = {
  appointment: 'Appointment',
  deadline: 'Due date',
  due: 'Payment due',
  task: 'Task',
} as const

const modalityLabels = {
  'in-person': 'On-site',
  phone: 'Phone',
  video: 'Video call',
} as const

const calendarLabels = {
  appointments: 'Appointments',
  personal: 'Personal',
  sales: 'Sales',
} as const

export const calendar1Definition = defineCollection({
  key: 'calendar',
  record: {
    type: collectionType<CalendarRecord>(),
    key: 'id',
    label: 'title',
    favorite: { field: 'favorite' },
  },
  layouts: {
    calendar: true,
    list: {
      fields: [
        { id: 'modality', width: 'w-36' },
        { id: 'when', width: 'w-52' },
        { id: 'location', width: 'w-40' },
        { id: 'kind', width: 'w-32' },
        { id: 'owner', width: 'w-40' },
      ],
    },
    datatable: true,
  },
  columns: [
    { id: 'title', sort: 'title', size: 320, loading: 'title' },
    {
      id: 'modality',
      sort: 'modality',
      size: 170,
      loading: 'badge',
      hideable: true,
      icon: 'meeting',
    },
    {
      id: 'when',
      sort: 'when',
      size: 260,
      loading: 'text',
      hideable: true,
      icon: 'calendar',
    },
    {
      id: 'location',
      size: 220,
      loading: 'text',
      hideable: true,
      icon: 'location',
    },
    {
      id: 'kind',
      sort: 'kind',
      size: 160,
      loading: 'badge',
      hideable: true,
      icon: 'type',
    },
    {
      id: 'owner',
      size: 190,
      loading: 'avatar',
      hideable: true,
      icon: 'user',
    },
  ],
  sorts: ['when', 'title', 'modality', 'kind'],
  filters: {
    kind: { options: ['appointment', 'deadline', 'due', 'task'], icon: 'type' },
    modality: { options: ['in-person', 'phone', 'video'], icon: 'meeting' },
    owner: { options: 'people', icon: 'user' },
    calendar: {
      options: ['appointments', 'personal', 'sales'],
      icon: 'calendar',
    },
  },
  filterLayouts: ['list', 'datatable'],
  groupings: {
    day: { field: 'day', options: 'days' },
    kind: { field: 'kind', options: 'kinds' },
    modality: { field: 'modality', options: 'modalities' },
    owner: { field: 'ownerId', options: 'owners' },
    calendar: { field: 'calendar', options: 'calendars' },
  },
  actions: {
    open: { on: 'selection', icon: 'open', max: 1 },
    cancel: {
      on: 'selection',
      icon: 'cancel',
      tone: 'destructive',
      when: { cancelable: true },
    },
  },
  events: {
    createAt: collectionType<CalendarSlot>(),
    reschedule: collectionType<CalendarReschedule>(),
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 20,
    groupBy: 'day',
    sort: { id: 'when', direction: 'asc' },
    visibleColumns: ['title', 'modality', 'when', 'location'],
  },
  labels: {
    columns: {
      title: 'Title',
      modality: 'Format',
      when: 'When',
      location: 'Location',
      kind: 'Type',
      owner: 'Owner',
    },
    sorts: {
      when: 'When',
      title: 'Title',
      modality: 'Format',
      kind: 'Type',
    },
    filters: {
      kind: 'Type',
      modality: 'Format',
      owner: 'Owner',
      calendar: 'Calendar',
    },
    options: {
      kind: kindLabels,
      modality: modalityLabels,
      calendar: calendarLabels,
    },
    anyValue: {
      kind: 'All',
      modality: 'All',
      owner: 'All',
      calendar: 'All',
    },
    actions: { open: 'Open', cancel: 'Cancel' },
    groupings: {
      day: 'Day',
      kind: 'Type',
      modality: 'Format',
      owner: 'Owner',
      calendar: 'Calendar',
    },
  },
  texts: {
    allDay: 'All day',
    calendars: calendarLabels,
    completedCaption: 'Done',
    create: 'New appointment',
    display: 'View',
    empty: 'Nothing on the calendar in this period.',
    emptyFiltered: 'Nothing on the calendar with these filters.',
    emptyGroup: 'Nothing in this group.',
    entryName: '{kind}: {label}',
    errorTitle: 'Could not load the calendar',
    kinds: kindLabels,
    loading: 'Loading appointments',
    modalities: modalityLabels,
    next: 'Next period',
    noLocation: 'No location',
    openRecord: 'Open details: {label}',
    period: 'Period',
    periods: { day: 'Day', month: 'Month', week: 'Week' },
    previous: 'Previous period',
    selectAll: 'Select all appointments',
    selectedCount: {
      one: '{count} appointment selected',
      other: '{count} appointments selected',
    },
    selectionActions: 'Actions for the selected appointments',
    showAllColumns: 'Show all columns',
    today: 'Today',
    toolbar: 'Calendar controls',
    unassigned: 'No owner',
    visibleColumns: 'Visible columns',
  },
})
