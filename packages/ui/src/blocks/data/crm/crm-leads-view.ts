import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import {
  crmLeadsArchivedChoices,
  crmLeadsOrigins,
  crmLeadsSorts,
} from './options'
import type { CrmLeadRow } from './types'

const fieldLabels = {
  stage: 'Etapa',
  owner: 'Responsável',
  origin: 'Origem',
  tags: 'Tags',
} as const

export const crmLeadsView = defineCollectionView({
  key: 'crm-leads',
  record: {
    type: collectionViewType<CrmLeadRow>(),
    key: 'id',
    label: 'title',
  },
  layouts: { kanban: { groupBy: 'stage' }, datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 280, loading: 'text' },
    { id: 'contact', size: 220, loading: 'text' },
    { id: 'stage', size: 170, loading: 'badge' },
    { id: 'origin', size: 160, loading: 'text' },
    { id: 'owner', size: 170, loading: 'avatar' },
    { id: 'value', size: 140, loading: 'text', align: 'end' },
    { id: 'nextAction', size: 220, loading: 'text' },
    { id: 'nextActionAt', size: 140, loading: 'text' },
    { id: 'tags', size: 200, loading: 'badge' },
  ],
  sorts: crmLeadsSorts,
  filters: {
    stage: { options: 'stages', icon: 'stage' },
    owner: { options: 'owners', icon: 'owner' },
    origin: { options: crmLeadsOrigins, icon: 'origin' },
    tags: { options: 'tags', multiple: true, icon: 'tags' },
    archived: { options: crmLeadsArchivedChoices, icon: 'archived' },
  },
  groupings: {
    stage: {
      field: 'stageId',
      options: 'stageColumns',
      movable: true,
      moveWhen: { movable: true },
    },
    owner: { field: 'ownerId', options: 'ownerColumns' },
    origin: { field: 'origin', options: 'originColumns' },
  },
  actions: {
    stage: {
      on: 'selection',
      choices: 'stages',
      icon: 'move',
      when: { movable: true },
    },
    owner: {
      on: 'selection',
      choices: 'owners',
      icon: 'owner',
      when: { editable: true },
    },
    archive: {
      on: 'selection',
      icon: 'archive',
      when: { editable: true, archived: false },
    },
  },
  edits: ['stageId', 'origin', 'ownerId'],
  events: { createInStage: collectionViewType<string>() },
  create: {},
  pagination: true,
  selection: true,
  defaults: { sort: { id: 'created', direction: 'desc' } },
  labels: {
    columns: {
      ...fieldLabels,
      title: 'Lead',
      contact: 'Contato',
      value: 'Valor',
      nextAction: 'Próxima ação',
      nextActionAt: 'Prazo',
    },
    sorts: {
      created: 'Criação',
      updated: 'Atualização',
      'next-action': 'Próxima ação',
      value: 'Valor',
    },
    filters: { ...fieldLabels, archived: 'Arquivados' },
    options: {
      origin: {
        referral: 'Indicação',
        website: 'Site',
        'social-media': 'Redes sociais',
        'paid-ads': 'Anúncios pagos',
        event: 'Evento',
        'existing-client': 'Cliente atual',
        other: 'Outro',
      },
      archived: { include: 'Com arquivados', only: 'Só arquivados' },
    },
    anyValue: {
      stage: 'Todas',
      owner: 'Todos',
      origin: 'Todas',
      archived: 'Sem arquivados',
    },
    groupings: {
      stage: fieldLabels.stage,
      owner: fieldLabels.owner,
      origin: fieldLabels.origin,
    },
    actions: {
      stage: 'Mover para etapa',
      owner: fieldLabels.owner,
      archive: 'Arquivar',
    },
    views: { all: 'Todos os leads' },
  },
  texts: {
    boardHasMore:
      'Algumas etapas mostram só os primeiros leads. Filtre ou use a tabela para ver o resto.',
    create: 'Novo lead',
    createInStage: 'Novo lead em {stage}',
    empty: 'Nenhum lead ainda.',
    emptyColumn: 'Nenhum lead nesta etapa.',
    emptyFiltered: 'Nenhum lead com esses filtros.',
    errorDescription: 'Verifique sua conexão e tente novamente.',
    errorTitle: 'Não foi possível listar os leads',
    layouts: { kanban: 'Quadro' },
    loading: 'Carregando leads',
    noContact: '—',
    noDeadline: '—',
    noNextAction: 'Sem próxima ação',
    noValue: 'Sem valor',
    pagination: 'Paginação de leads',
    savedViews: {
      create: 'Salvar visão',
      modified: '{label} (alterada)',
      savedViews: 'Minhas visões',
      search: 'Buscar visões',
      searchPlaceholder: 'Buscar visões...',
      update: 'Atualizar “{label}”',
    },
    selectAll: 'Selecionar todos os leads',
    selectedCount: {
      one: '{count} lead selecionado',
      other: '{count} leads selecionados',
    },
    selectionActions: 'Ações dos leads selecionados',
    title: 'Leads',
    toolbar: 'Controles de leads',
    unassigned: 'Sem responsável',
    viewCount: {
      one: '{label}, {count} lead',
      other: '{label}, {count} leads',
    },
    viewList: 'Visões',
  },
})
