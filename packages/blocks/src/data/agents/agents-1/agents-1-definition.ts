import { propertyLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { agentStatuses, agentStatusLabels } from '../shared/agents-options'
import type { AgentRow } from './types'

const columnLabels = {
  agent: 'Agent',
  status: propertyLabels.status,
  runtime: 'Runtime',
  model: 'Model',
  owner: propertyLabels.owner,
  team: propertyLabels.team,
  lastRun: 'Last run',
  successRate: 'Success rate',
}

export const agents1Definition = defineCollection({
  key: 'agents-1',
  record: {
    type: collectionType<AgentRow>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'agent', size: 215, grow: true, sort: 'agent', loading: 'avatar' },
    {
      id: 'status',
      size: 165,
      sort: 'status',
      hideable: true,
      loading: 'badge',
    },
    { id: 'runtime', size: 210, hideable: true, loading: 'text' },
    { id: 'model', size: 145, hideable: true, loading: 'text' },
    {
      id: 'owner',
      size: 160,
      sort: 'owner',
      hideable: true,
      loading: 'avatar',
    },
    { id: 'team', size: 110, hideable: true, loading: 'text' },
    {
      id: 'lastRun',
      size: 190,
      sort: 'lastRun',
      hideable: true,
      loading: 'text',
    },
    {
      id: 'successRate',
      size: 165,
      sort: 'successRate',
      hideable: true,
      loading: 'text',
    },
  ],
  sorts: ['agent', 'status', 'owner', 'lastRun', 'successRate'],
  filters: {
    status: { options: agentStatuses, icon: 'status' },
    runtime: { options: 'runtimes', icon: 'runtime' },
    owner: { options: 'owners', icon: 'owner' },
    team: { options: 'teams', icon: 'team' },
  },
  actions: {
    pause: { on: 'selection', icon: 'pause', when: { pausable: true } },
    archive: { on: 'selection', icon: 'archive', tone: 'destructive' },
  },
  create: {},
  density: true,
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  selection: true,
  defaults: {
    pageSize: 20,
    sort: { id: 'lastRun', direction: 'desc' },
  },
  labels: {
    columns: columnLabels,
    sorts: {
      agent: columnLabels.agent,
      status: columnLabels.status,
      owner: columnLabels.owner,
      lastRun: columnLabels.lastRun,
      successRate: columnLabels.successRate,
    },
    filters: {
      status: columnLabels.status,
      runtime: columnLabels.runtime,
      owner: columnLabels.owner,
      team: columnLabels.team,
    },
    options: { status: agentStatusLabels },
    anyValue: { status: 'All', runtime: 'All', owner: 'All', team: 'All' },
    actions: { pause: 'Pause', archive: 'Archive' },
  },
  texts: {
    create: 'New agent',
    empty: 'No agents to show.',
    emptyFiltered: 'No agents match these filters.',
    errorTitle: 'Could not load the agents',
    loading: 'Loading agents',
    noRuns: 'No runs yet',
    openRecord: 'Open agent {label}',
    pagination: 'Table pagination',
    selectAll: 'Select all agents',
    selectedCount: {
      one: '{count} agent selected',
      other: '{count} agents selected',
    },
    selectionActions: 'Actions for the selected agents',
    title: 'All agents',
    toolbar: 'Agent controls',
  },
})
