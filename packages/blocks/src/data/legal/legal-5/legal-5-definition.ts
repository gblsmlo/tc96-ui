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
  selection: true,
  savePreference: true,
  defaults: {
    view: 'all',
    sort: { id: 'recent', direction: 'asc' },
    visibleColumns: ['title', 'code', 'status', 'clients', 'owner'],
  },
  labels: {
    columns: {
      amount: legalTerms.amount,
      clients: legalTerms.client,
      code: 'Número',
      counterparty: 'Parte contrária',
      endsOn: 'Vigência até',
      owner: legalTerms.owner,
      status: legalTerms.status,
      title: legalTerms.contract,
      type: legalTerms.type,
    },
    sorts: {
      ...legalSortLabels,
      amount: legalTerms.amount,
      endsOn: 'Vigência',
      title: 'Nome',
    },
    filters: {
      client: legalTerms.client,
      owner: legalTerms.owner,
      stage: legalTerms.status,
    },
    options: { stage: legalStatusLabels.contracts },
    anyValue: { client: 'Todos', owner: 'Todos', stage: 'Todos' },
    groupings: { owner: legalTerms.owner, stage: legalTerms.status },
    actions: { owner: legalTerms.owner, stage: legalTerms.status },
    views: {
      all: 'Todos',
    },
  },
  texts: {
    ...legalTexts,
    contractTypes: {
      fees: 'Honorários',
      lease: 'Locação',
      nda: 'Confidencialidade',
      partnership: 'Parceria',
      services: 'Prestação de serviços',
    },
    create: 'Novo contrato',
    empty: 'Nenhum contrato ainda.',
    emptyColumn: 'Nenhum contrato neste grupo.',
    emptyFiltered: 'Nenhum contrato com esses filtros.',
    emptyGroup: 'Nenhum contrato neste grupo.',
    errorTitle: 'Não foi possível carregar os contratos',
    loading: 'Carregando contratos',
    pagination: 'Paginação de contratos',
    selectAll: 'Selecionar todos os contratos',
    selectionActions: 'Ações dos contratos selecionados',
    title: 'Contratos',
    toolbar: 'Controles de contratos',
    viewCount: {
      one: '{label}, {count} contrato',
      other: '{label}, {count} contratos',
    },
  },
})
