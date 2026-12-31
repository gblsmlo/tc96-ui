import {
  priorityLabels,
  propertyLabels,
  stateLabels,
} from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  supportTicketsQueues,
  supportTicketsSorts,
  supportTicketsStatuses,
} from './support-1-options'
import type { SupportTicket } from './types'

const columnLabels = {
  ticket: 'Ticket',
  requester: 'Requester',
  queue: 'Queue',
  priority: propertyLabels.priority,
  sla: 'SLA',
  status: propertyLabels.status,
} as const

const empty = 'No tickets to show.'

export const support1Definition = defineCollection({
  key: 'support-tickets',
  record: {
    type: collectionType<SupportTicket>(),
    key: 'id',
    label: 'code',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'ticket', sort: 'ticket', size: 380, loading: 'title' },
    {
      id: 'requester',
      sort: 'requester',
      size: 210,
      hideable: true,
      loading: 'avatar',
    },
    { id: 'queue', sort: 'queue', size: 170, hideable: true, loading: 'badge' },
    {
      id: 'priority',
      sort: 'priority',
      size: 130,
      hideable: true,
      loading: 'badge',
    },
    { id: 'sla', sort: 'sla', size: 200, hideable: true, loading: 'title' },
    {
      id: 'status',
      sort: 'status',
      size: 140,
      hideable: true,
      loading: 'badge',
    },
  ],
  views: { saved: true },
  sorts: supportTicketsSorts,
  filters: {
    queue: { options: supportTicketsQueues, icon: 'queue' },
    status: { options: supportTicketsStatuses, icon: 'status' },
  },
  actions: {
    assignOwner: { on: 'selection', choices: 'owners', icon: 'assignOwner' },
    status: {
      on: 'selection',
      choices: supportTicketsStatuses,
      icon: 'updateStatus',
    },
  },
  events: {
    export: collectionType<null>(),
    search: collectionType<string>(),
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  defaults: { pageSize: 20 },
  selection: true,
  savePreference: true,
  density: true,
  labels: {
    columns: columnLabels,
    sorts: columnLabels,
    filters: { queue: 'Queue', status: propertyLabels.status },
    options: {
      queue: {
        authentication: 'Authentication',
        billing: 'Billing',
        integrations: 'Integrations',
        platform: 'Platform',
      },
      status: {
        open: stateLabels.open,
        pending: stateLabels.pending,
        resolved: 'Resolved',
      },
    },
    anyValue: { queue: 'All queues', status: 'All statuses' },
    actions: {
      assignOwner: 'Assign owner',
      status: 'Update status',
    },
  },
  texts: {
    create: 'New ticket',
    densities: {
      comfortable: 'Comfortable',
      compact: 'Compact',
      medium: 'Default',
    },
    density: 'Row height',
    empty,
    emptyFiltered: empty,
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the tickets',
    export: 'Export CSV',
    loading: 'Loading tickets',
    pagination: 'Table pagination',
    priorities: {
      low: priorityLabels.low,
      medium: priorityLabels.medium,
      high: priorityLabels.high,
      urgent: priorityLabels.urgent,
    },
    retry: 'Try again',
    savePreference: 'Save view',
    savedViews: {
      create: 'Create new view',
      empty: 'No views found',
      savedViews: 'Views',
      search: 'Search views',
      searchPlaceholder: 'Search views...',
    },
    search: 'Search tickets',
    selectAll: 'Select all tickets on the page',
    selectedCount: {
      one: '{count} ticket selected',
      other: '{count} tickets selected',
    },
    selectionActions: 'Actions for the selected tickets',
    title: 'Support queue',
    toolbar: 'Support queue controls',
    viewList: 'Select view',
  },
})
