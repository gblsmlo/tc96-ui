import { propertyLabels, statusLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { moduleStatuses } from './modules-options'
import type { Module } from './types'

const columnLabels = {
  module: 'Module',
  progress: 'Progress',
  window: 'Window',
  status: propertyLabels.status,
}

export const modules1Definition = defineCollection({
  key: 'modules',
  record: {
    type: collectionType<Module>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
    favorite: { field: 'favorite' },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'module', sort: 'module', size: 360, loading: 'title' },
    {
      id: 'progress',
      sort: 'progress',
      size: 180,
      hideable: true,
      loading: 'text',
    },
    {
      id: 'window',
      sort: 'window',
      size: 180,
      hideable: true,
      loading: 'text',
    },
    {
      id: 'status',
      sort: 'status',
      size: 150,
      hideable: true,
      loading: 'badge',
    },
  ],
  sorts: ['module', 'progress', 'window', 'status'],
  filters: { status: { options: moduleStatuses, icon: 'status' } },
  actions: {
    open: { on: 'row', when: { openable: true } },
    duplicate: { on: 'row' },
    archive: { on: 'row', tone: 'destructive' },
  },
  events: { search: collectionType<string>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20 },
  density: true,
  labels: {
    columns: columnLabels,
    sorts: columnLabels,
    filters: { status: columnLabels.status },
    options: {
      status: {
        'in-progress': statusLabels['in-progress'],
        planned: 'Planned',
        backlog: statusLabels.backlog,
        done: statusLabels.done,
      },
    },
    anyValue: { status: 'All' },
    actions: {
      open: 'Open module',
      duplicate: 'Duplicate',
      archive: 'Archive',
    },
  },
  texts: {
    create: 'Add module',
    empty: 'No modules to show.',
    emptyFiltered: 'No modules match these filters.',
    errorTitle: 'Could not load the modules',
    loading: 'Loading modules',
    owner: 'Owner: {name}',
    pagination: 'Table pagination',
    ready: '{percent} ready',
    search: 'Search modules',
    selectAll: 'Select all modules',
    selectedCount: {
      one: '{count} module selected',
      other: '{count} modules selected',
    },
    selectionActions: 'Actions for the selected modules',
    tasks: '{done}/{total} tasks',
    title: 'Modules',
    toolbar: 'Module controls',
    windowDays: '{days}-day window',
  },
})
