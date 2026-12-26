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
import { legalContractStatuses } from '../shared/legal-options'
import type { LegalContract } from '../shared/types'

export const legal5Definition = defineCollection({
  key: 'legal-contracts',
  record: {
    type: collectionType<LegalContract>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true, kanban: { groupBy: 'stage' } },
  views: { items: ['all'], saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'code', size: 180, hideable: true, icon: 'number' },
    { id: 'status', size: 160, hideable: true, icon: 'status' },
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
    { id: 'counterparty', size: 200, hideable: true, icon: 'counterparty' },
    { id: 'type', size: 180, hideable: true, icon: 'type' },
    { id: 'endsOn', size: 150, hideable: true, icon: 'fatalDate' },
    { id: 'amount', size: 140, hideable: true, icon: 'amount' },
  ],
  sorts: ['recent', 'title', 'endsOn', 'amount'],
  filters: {
    stage: { options: legalContractStatuses, multiple: true, icon: 'status' },
    owner: { options: 'people', icon: 'person' },
    client: { options: 'clients', icon: 'client' },
  },
  groupings: {
    stage: {
      field: 'status',
      options: legalContractStatuses,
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
    stage: { on: 'selection', choices: legalContractStatuses, icon: 'phase' },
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
    visibleColumns: ['title', 'code', 'status', 'clients', 'owner'],
  },
  labels: {
    columns: {
      amount: legalTerms.amount,
      clients: legalTerms.client,
      code: 'Number',
      counterparty: 'Opposing party',
      endsOn: 'Valid until',
      owner: legalTerms.owner,
      status: legalTerms.status,
      title: legalTerms.contract,
      type: legalTerms.type,
    },
    sorts: {
      ...legalSortLabels,
      amount: legalTerms.amount,
      endsOn: 'Term',
      title: 'Name',
    },
    filters: {
      client: legalTerms.client,
      owner: legalTerms.owner,
      stage: legalTerms.status,
    },
    options: { stage: legalStatusLabels.contracts },
    anyValue: { client: 'All', owner: 'All', stage: 'All' },
    groupings: { owner: legalTerms.owner, stage: legalTerms.status },
    actions: { owner: legalTerms.owner, stage: legalTerms.status },
    views: {
      all: 'All',
    },
  },
  texts: {
    ...legalTexts,
    contractTypes: {
      fees: 'Fees',
      lease: 'Lease',
      nda: 'Confidentiality',
      partnership: 'Partnership',
      services: 'Services',
    },
    create: 'New contract',
    empty: 'No contracts yet.',
    emptyColumn: 'No contracts in this group.',
    emptyFiltered: 'No contracts match these filters.',
    emptyGroup: 'No contracts in this group.',
    errorTitle: 'Could not load the contracts',
    loading: 'Loading contracts',
    pagination: 'Contracts pagination',
    selectAll: 'Select all contracts',
    selectionActions: 'Actions for the selected contracts',
    title: 'Contracts',
    toolbar: 'Contract controls',
    viewCount: {
      one: '{label}, {count} contract',
      other: '{label}, {count} contracts',
    },
  },
})
