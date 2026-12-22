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
    { id: 'title', size: 320, loading: 'title' },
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
    { id: 'since', size: 150, hideable: true, icon: 'date' },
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
  selection: true,
  savePreference: true,
  defaults: {
    view: 'all',
    sort: { id: 'recent', direction: 'asc' },
    visibleColumns: ['title', 'status', 'owner'],
  },
  labels: {
    columns: {
      cases: 'Processos ativos',
      contact: 'Contato principal',
      contracts: 'Contratos',
      kind: legalTerms.type,
      owner: legalTerms.owner,
      since: 'Cliente desde',
      status: legalTerms.status,
      title: legalTerms.client,
    },
    sorts: {
      ...legalSortLabels,
      since: 'Cliente desde',
      title: 'Nome',
    },
    filters: {
      owner: legalTerms.owner,
      stage: legalTerms.status,
    },
    options: { stage: legalStatusLabels.clients },
    anyValue: { owner: 'Todos', stage: 'Todos' },
    groupings: { owner: legalTerms.owner, stage: legalTerms.status },
    actions: { owner: legalTerms.owner, stage: legalTerms.status },
    views: {
      all: 'Todos',
      company: 'Pessoa jurídica',
      person: 'Pessoa física',
    },
  },
  texts: {
    ...legalTexts,
    clientKinds: { company: 'Pessoa jurídica', person: 'Pessoa física' },
    create: 'Novo cliente',
    empty: 'Nenhum cliente ainda.',
    emptyColumn: 'Nenhum cliente neste grupo.',
    emptyFiltered: 'Nenhum cliente com esses filtros.',
    emptyGroup: 'Nenhum cliente neste grupo.',
    errorTitle: 'Não foi possível carregar os clientes',
    loading: 'Carregando clientes',
    pagination: 'Paginação de clientes',
    selectAll: 'Selecionar todos os clientes',
    selectionActions: 'Ações dos clientes selecionados',
    title: 'Clientes',
    toolbar: 'Controles de clientes',
    viewCount: {
      one: '{label}, {count} cliente',
      other: '{label}, {count} clientes',
    },
  },
})
