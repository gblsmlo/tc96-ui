import { propertyLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { agentStatuses, agentStatusLabels } from '../shared/agents-options'
import type { MyAgent, MyAgentPin, MyAgentsView } from './types'

const views: readonly MyAgentsView[] = ['created', 'shared']

export const agents2Definition = defineCollection({
  key: 'agents-2',
  record: {
    type: collectionType<MyAgent>(),
    key: 'id',
    label: 'name',
  },
  layouts: {
    gallery: {
      columns: 3,
      loading: { density: 'compact', eyebrow: false, footerSeparator: false },
    },
  },
  views: { all: true, items: views },
  columns: [
    { id: 'agent', size: 300, loading: 'avatar' },
    { id: 'status', size: 140, loading: 'badge' },
    { id: 'model', size: 150, loading: 'text' },
    { id: 'lastConversation', size: 220, loading: 'text' },
  ],
  sorts: ['recent', 'name'],
  filters: { status: { options: agentStatuses, icon: 'status' } },
  events: {
    pin: collectionType<MyAgentPin>(),
    startConversation: collectionType<string>(),
  },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: {
    pageSize: 20,
    sort: { id: 'recent', direction: 'desc' },
  },
  labels: {
    columns: {
      agent: 'Agent',
      status: propertyLabels.status,
      model: 'Model',
      lastConversation: 'Last conversation',
    },
    sorts: { recent: 'Last conversation', name: 'Name' },
    filters: { status: propertyLabels.status },
    options: { status: agentStatusLabels },
    anyValue: { status: 'All' },
    views: {
      all: 'All',
      created: 'Created by me',
      shared: 'Shared with me',
    },
  },
  texts: {
    createdByMe: 'Created by me',
    empty: 'No agents here.',
    emptyFiltered: 'No agents match these filters.',
    errorTitle: 'Could not load your agents',
    lastConversation: 'Last conversation on {date}',
    loading: 'Loading your agents',
    noConversation: 'No conversations yet',
    openRecord: 'Open agent {label}',
    pagination: 'Agents pagination',
    pinRecord: 'Pin {label}',
    sharedBy: 'Shared by {name}',
    startConversation: 'Start conversation',
    startConversationWith: 'Start conversation with {label}',
    title: 'My agents',
    toolbar: 'Agent controls',
    viewCount: {
      one: '{label}, {count} agent',
      other: '{label}, {count} agents',
    },
    viewList: 'Views',
  },
})
