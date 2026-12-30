import { propertyLabels, stateLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { runtimeStatuses } from './runtimes-options'
import type { Runtime } from './types'

const columnLabels = {
  name: 'Runtime',
  kind: 'Kind',
  host: 'Host',
  status: propertyLabels.status,
  version: 'Version',
  agents: 'Agents',
  tasks: 'Running tasks',
  heartbeat: 'Last heartbeat',
}

export const runtimes1Definition = defineCollection({
  key: 'runtimes',
  record: {
    type: collectionType<Runtime>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'name', sort: 'name', size: 185, loading: 'title' },
    { id: 'kind', sort: 'kind', size: 155, hideable: true, loading: 'text' },
    { id: 'host', size: 230, hideable: true, loading: 'text' },
    {
      id: 'status',
      sort: 'status',
      size: 110,
      hideable: true,
      loading: 'badge',
    },
    { id: 'version', size: 105, hideable: true, loading: 'text' },
    { id: 'agents', size: 130, hideable: true, loading: 'text' },
    { id: 'tasks', sort: 'tasks', size: 180, hideable: true, loading: 'text' },
    {
      id: 'heartbeat',
      sort: 'heartbeat',
      size: 185,
      hideable: true,
      loading: 'text',
    },
  ],
  sorts: ['name', 'kind', 'status', 'tasks', 'heartbeat'],
  filters: {
    status: { options: runtimeStatuses, icon: 'status' },
    kind: { options: 'kinds', icon: 'kind' },
  },
  actions: {
    restart: { on: 'row', when: { restartable: true } },
    remove: { on: 'row', tone: 'destructive' },
  },
  create: {},
  density: true,
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: {
    columns: columnLabels,
    sorts: {
      name: columnLabels.name,
      kind: columnLabels.kind,
      status: columnLabels.status,
      tasks: columnLabels.tasks,
      heartbeat: columnLabels.heartbeat,
    },
    filters: { status: columnLabels.status, kind: columnLabels.kind },
    options: {
      status: { online: stateLabels.online, offline: stateLabels.offline },
    },
    anyValue: { status: 'All', kind: 'All' },
    actions: { restart: 'Restart', remove: 'Remove' },
  },
  texts: {
    agentsOf: 'Agents on {label}',
    create: 'Add runtime',
    empty: 'No runtimes to show.',
    emptyFiltered: 'No runtimes match these filters.',
    errorTitle: 'Could not load the runtimes',
    loading: 'Loading runtimes',
    noAgents: 'No agents',
    noHeartbeat: 'Never',
    pagination: 'Table pagination',
    tasksAtLimit: '{running} of {limit} tasks running, at the limit',
    tasksRunning: '{running} of {limit} tasks running',
    title: 'Runtimes',
    toolbar: 'Runtime controls',
  },
})
