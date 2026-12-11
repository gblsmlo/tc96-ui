import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import { legalSortLabels, legalTerms, legalTexts } from '../labels'
import { legalPublicationViews } from '../legal-options'
import type { LegalPublication } from '../types'

export const legalPublicationsView = defineCollectionView({
  key: 'legal-publications',
  record: {
    type: collectionViewType<LegalPublication>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { items: legalPublicationViews, saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'lawsuit', size: 260, hideable: true, icon: 'case' },
    { id: 'number', size: 260, hideable: true, icon: 'number' },
    { id: 'tribunal', size: 140, hideable: true, icon: 'court' },
    { id: 'availableOn', size: 150, hideable: true, icon: 'date' },
    { id: 'excerpt', size: 320, hideable: true, icon: 'excerpt' },
    {
      id: 'lawyers',
      size: 200,
      loading: 'avatar',
      hideable: true,
      icon: 'person',
    },
    { id: 'wait', size: 130, hideable: true, icon: 'daysLeft' },
  ],
  sorts: ['recent', 'availableOn'],
  create: {},
  pagination: true,
  selection: true,
  savePreference: true,
  defaults: {
    view: 'all',
    sort: { id: 'recent', direction: 'asc' },
    visibleColumns: ['title', 'lawsuit', 'number'],
  },
  labels: {
    columns: {
      availableOn: 'Disponibilizada',
      excerpt: 'Trecho',
      lawsuit: legalTerms.lawsuit,
      lawyers: 'Advogados',
      number: 'Número',
      title: 'Publicação',
      tribunal: 'Tribunal',
      wait: 'Aguardando',
    },
    sorts: { ...legalSortLabels, availableOn: 'Disponibilizada' },
    views: {
      all: 'Todas',
      linked: 'Com processo',
      unlinked: legalTerms.noLawsuit,
    },
  },
  texts: {
    ...legalTexts,
    create: 'Nova publicação',
    empty: 'Nenhuma publicação para decidir.',
    emptyFiltered: 'Nenhuma publicação com esses filtros.',
    errorTitle: 'Não foi possível carregar as publicações',
    loading: 'Carregando publicações',
    openRecord: 'Abrir publicação {label}',
    pagination: 'Paginação das publicações',
    selectAll: 'Selecionar todas as publicações',
    selectionActions: 'Ações das publicações selecionadas',
    title: 'Publicações',
    toolbar: 'Controles de publicações',
    viewCount: {
      one: '{label}, {count} publicação',
      other: '{label}, {count} publicações',
    },
  },
})
