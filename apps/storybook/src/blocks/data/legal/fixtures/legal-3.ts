import { legal3Texts } from '@tc96/locales/pt-BR/blocks/data/legal'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

interface Publication {
  availableOn: string
  excerpt: string
  id: string
  lawsuitTitle: string | null
  lawyers: string[]
  number: string | null
  title: string
  tribunal: string
  wait: string
}

export const publicationsCollection = defineCollection({
  key: 'legal-publications',
  record: { type: collectionType<Publication>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  views: { items: ['all', 'unlinked', 'linked'], saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'lawsuit', size: 260, hideable: true, icon: 'case' },
    { id: 'number', size: 260, hideable: true, icon: 'number' },
    { id: 'tribunal', size: 140, hideable: true, icon: 'court' },
    {
      id: 'availableOn',
      sort: 'availableOn',
      size: 150,
      hideable: true,
      icon: 'date',
    },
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
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 20,
    view: 'all',
    sort: { id: 'recent', direction: 'asc' },
    visibleColumns: ['title', 'lawsuit', 'number'],
  },
  labels: legal3Texts.labels,
  texts: legal3Texts.texts,
})

export const publicationsRules: CollectionRules<Publication> = {
  definition: publicationsCollection,
  inView: ({ lawsuitTitle }, view) =>
    view === 'all' || (lawsuitTitle !== null) === (view === 'linked'),
}

export const publications: Publication[] = [
  {
    availableOn: '2026-11-27',
    excerpt:
      'Intime-se a parte autora para se manifestar sobre a contestação no prazo de 15 dias.',
    id: 'pub-701',
    lawsuitTitle: 'Ação de cobrança contra fornecedor de farinha',
    lawyers: ['Beatriz Nogueira'],
    number: '5001234-18.2026.8.26.9001',
    title: 'Intimação',
    tribunal: 'TJSP',
    wait: '2 dias',
  },
  {
    availableOn: '2026-11-26',
    excerpt:
      'Designo audiência de conciliação para o dia 10 de dezembro, às 14h.',
    id: 'pub-702',
    lawsuitTitle: null,
    lawyers: ['Rafael Antunes', 'Camila Duarte'],
    number: '0010457-62.2026.5.15.9002',
    title: 'Despacho',
    tribunal: 'TRT-15',
    wait: '3 dias',
  },
  {
    availableOn: '2026-11-25',
    excerpt: 'Julgo procedente o pedido para condenar a ré ao pagamento.',
    id: 'pub-703',
    lawsuitTitle: 'Indenização por erro em exame laboratorial',
    lawyers: ['Thiago Freitas'],
    number: '1009876-40.2025.8.26.9003',
    title: 'Sentença',
    tribunal: 'TJSP',
    wait: '4 dias',
  },
  {
    availableOn: '2026-11-24',
    excerpt: 'Cite-se a parte ré no endereço indicado na inicial.',
    id: 'pub-704',
    lawsuitTitle: null,
    lawyers: ['Beatriz Nogueira'],
    number: null,
    title: 'Citação',
    tribunal: 'TJRJ',
    wait: '5 dias',
  },
]
