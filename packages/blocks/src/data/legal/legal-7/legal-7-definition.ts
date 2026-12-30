import { propertyLabels } from '@tc96/core/vocabulary'
import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  legalSortLabels,
  legalStatusLabels,
  legalTerms,
  legalTexts,
} from '../shared/legal-labels'
import { legalClientStatuses, legalClientViews } from '../shared/legal-options'
import type { LegalClient } from '../shared/types'

export const legal7Definition = defineCollection({
  key: 'legal-clients',
  record: {
    type: collectionType<LegalClient>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true, kanban: { groupBy: 'stage' } },
  views: { items: legalClientViews, saved: true },
  columns: [
    { id: 'title', sort: 'title', size: 320, loading: 'title' },
    { id: 'status', size: 160, hideable: true, icon: 'status' },
    {
      id: 'owner',
      size: 190,
      loading: 'avatar',
      hideable: true,
      icon: 'person',
    },
    { id: 'kind', size: 160, hideable: true, icon: 'type' },
    { id: 'contact', size: 240, hideable: true, icon: 'contact' },
    { id: 'cases', size: 140, hideable: true, icon: 'case' },
    { id: 'contracts', size: 120, hideable: true, icon: 'contract' },
    { id: 'since', sort: 'since', size: 150, hideable: true, icon: 'date' },
  ],
  sorts: ['recent', 'title', 'since'],
  filters: {
    stage: { options: legalClientStatuses, multiple: true, icon: 'status' },
    owner: { options: 'people', icon: 'person' },
  },
  groupings: {
    stage: {
      field: 'status',
      options: legalClientStatuses,
      movable: true,
      moveWhen: { readOnly: false },
    },
    owner: {
      field: 'ownerId',
      options: 'people',
      movable: true,
      moveWhen: { readOnly: false },
    },
  },
  actions: {
    stage: { on: 'selection', choices: legalClientStatuses, icon: 'phase' },
    owner: { on: 'selection', choices: 'people', icon: 'person' },
  },
  edits: ['status', 'ownerId'],
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 20,
    view: 'all',
    sort: { id: 'recent', direction: 'asc' },
    visibleColumns: ['title', 'status', 'owner'],
  },
  labels: {
    columns: {
      cases: 'Active lawsuits',
      contact: 'Main contact',
      contracts: 'Contracts',
      kind: legalTerms.type,
      owner: legalTerms.owner,
      since: 'Client since',
      status: legalTerms.status,
      title: legalTerms.client,
    },
    sorts: {
      ...legalSortLabels,
      since: 'Client since',
      title: 'Name',
    },
    filters: {
      owner: legalTerms.owner,
      stage: legalTerms.status,
    },
    options: { stage: legalStatusLabels.clients },
    anyValue: { owner: 'All', stage: 'All' },
    groupings: { owner: legalTerms.owner, stage: legalTerms.status },
    actions: { owner: legalTerms.owner, stage: legalTerms.status },
    views: {
      all: 'All',
      company: propertyLabels.company,
      person: 'Individual',
    },
  },
  texts: {
    ...legalTexts,
    clientKinds: { company: propertyLabels.company, person: 'Individual' },
    create: 'New client',
    empty: 'No clients yet.',
    emptyColumn: 'No clients in this group.',
    emptyFiltered: 'No clients match these filters.',
    emptyGroup: 'No clients in this group.',
    errorTitle: 'Could not load the clients',
    loading: 'Loading clients',
    pagination: 'Clients pagination',
    selectAll: 'Select all clients',
    selectionActions: 'Actions for the selected clients',
    title: 'Clients',
    toolbar: 'Client controls',
    viewCount: {
      one: '{label}, {count} client',
      other: '{label}, {count} clients',
    },
  },
})
