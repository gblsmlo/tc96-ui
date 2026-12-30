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
import { legalFeeStatuses } from '../shared/legal-options'
import type { LegalFee } from '../shared/types'

export const legal6Definition = defineCollection({
  key: 'legal-fees',
  record: {
    type: collectionType<LegalFee>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true, kanban: { groupBy: 'stage' } },
  views: { items: ['all'], saved: true },
  columns: [
    { id: 'title', sort: 'title', size: 320, loading: 'title' },
    { id: 'status', size: 150, hideable: true, icon: 'status' },
    {
      id: 'clients',
      size: 200,
      loading: 'avatar',
      hideable: true,
      icon: 'client',
    },
    {
      id: 'owner',
      size: 190,
      loading: 'avatar',
      hideable: true,
      icon: 'person',
    },
    { id: 'billingModel', size: 160, hideable: true, icon: 'billing' },
    { id: 'amount', sort: 'amount', size: 140, hideable: true, icon: 'amount' },
  ],
  sorts: ['recent', 'updated', 'title', 'amount'],
  filters: {
    stage: { options: legalFeeStatuses, multiple: true, icon: 'status' },
    owner: { options: 'people', icon: 'person' },
    client: { options: 'clients', icon: 'client' },
  },
  groupings: {
    stage: {
      field: 'status',
      options: legalFeeStatuses,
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
    stage: { on: 'selection', choices: legalFeeStatuses, icon: 'phase' },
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
    visibleColumns: ['title', 'status', 'clients', 'owner'],
  },
  labels: {
    columns: {
      amount: legalTerms.amount,
      billingModel: 'Billing model',
      clients: legalTerms.client,
      owner: legalTerms.owner,
      status: legalTerms.status,
      title: 'Fee',
    },
    sorts: {
      ...legalSortLabels,
      amount: legalTerms.amount,
      title: 'Name',
      updated: propertyLabels.updatedAt,
    },
    filters: {
      client: legalTerms.client,
      owner: legalTerms.owner,
      stage: legalTerms.status,
    },
    options: { stage: legalStatusLabels.fees },
    anyValue: { client: 'All', owner: 'All', stage: 'All' },
    groupings: { owner: legalTerms.owner, stage: legalTerms.status },
    actions: { owner: legalTerms.owner, stage: legalTerms.status },
    views: {
      all: 'All',
    },
  },
  texts: {
    ...legalTexts,
    billingModels: {
      contingency: 'Contingency',
      fixed: 'Fixed amount',
      hourly: 'Hourly',
      other: 'Other',
      subscription: 'Monthly fee',
    },
    create: 'New fee',
    empty: 'No fee agreements yet.',
    emptyColumn: 'No fee agreements in this group.',
    emptyFiltered: 'No fee agreements match these filters.',
    emptyGroup: 'No fee agreements in this group.',
    errorTitle: 'Could not load the fees',
    loading: 'Loading fees',
    pagination: 'Fees pagination',
    selectAll: 'Select all fees',
    selectionActions: 'Actions for the selected fees',
    title: 'Fees',
    toolbar: 'Fee controls',
    viewCount: {
      one: '{label}, {count} contract',
      other: '{label}, {count} contracts',
    },
  },
})
