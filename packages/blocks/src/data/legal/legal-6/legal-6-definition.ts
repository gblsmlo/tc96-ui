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
    { id: 'title', size: 320, loading: 'title' },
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
    { id: 'amount', size: 140, hideable: true, icon: 'amount' },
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
  selection: true,
  savePreference: true,
  defaults: {
    view: 'all',
    sort: { id: 'recent', direction: 'asc' },
    visibleColumns: ['title', 'status', 'clients', 'owner'],
  },
  labels: {
    columns: {
      amount: legalTerms.amount,
      billingModel: 'Modelo',
      clients: legalTerms.client,
      owner: legalTerms.owner,
      status: legalTerms.status,
      title: 'Honorário',
    },
    sorts: {
      ...legalSortLabels,
      amount: legalTerms.amount,
      title: 'Nome',
      updated: 'Atualização',
    },
    filters: {
      client: legalTerms.client,
      owner: legalTerms.owner,
      stage: legalTerms.status,
    },
    options: { stage: legalStatusLabels.fees },
    anyValue: { client: 'Todos', owner: 'Todos', stage: 'Todos' },
    groupings: { owner: legalTerms.owner, stage: legalTerms.status },
    actions: { owner: legalTerms.owner, stage: legalTerms.status },
    views: {
      all: 'Todos',
    },
  },
  texts: {
    ...legalTexts,
    billingModels: {
      contingency: 'Êxito',
      fixed: 'Valor fixo',
      hourly: 'Por hora',
      other: 'Outro',
      subscription: 'Mensalidade',
    },
    create: 'Novo honorário',
    empty: 'Nenhum contrato de honorários ainda.',
    emptyColumn: 'Nenhum contrato de honorários neste grupo.',
    emptyFiltered: 'Nenhum contrato de honorários com esses filtros.',
    emptyGroup: 'Nenhum contrato de honorários neste grupo.',
    errorTitle: 'Não foi possível carregar os honorários',
    loading: 'Carregando honorários',
    pagination: 'Paginação de honorários',
    selectAll: 'Selecionar todos os honorários',
    selectionActions: 'Ações dos honorários selecionados',
    title: 'Honorários',
    toolbar: 'Controles de honorários',
    viewCount: {
      one: '{label}, {count} contrato',
      other: '{label}, {count} contratos',
    },
  },
})
