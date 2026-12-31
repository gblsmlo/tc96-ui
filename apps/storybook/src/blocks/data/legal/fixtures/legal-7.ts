import { legal7Texts } from '@tc96/locales/pt-BR/blocks/data/legal'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'
import { legalOwnerIds } from './legal.ts'

const firmClientStatuses = [
  'prospect',
  'active',
  'defaulting',
  'inactive',
] as const

interface FirmClient {
  activeCases: number
  clientSince: string | null
  contact: { email: string; name: string } | null
  contracts: number
  id: string
  kind: 'company' | 'person'
  ownerId: string | null
  readOnly?: boolean
  status: (typeof firmClientStatuses)[number]
  title: string
}

export const firmClientsCollection = defineCollection({
  key: 'legal-clients',
  record: { type: collectionType<FirmClient>(), key: 'id', label: 'title' },
  layouts: { datatable: true, kanban: { groupBy: 'stage' } },
  views: { items: ['all', 'company', 'person'], saved: true },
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
    stage: { options: firmClientStatuses, multiple: true, icon: 'status' },
    owner: { options: 'people', icon: 'person' },
  },
  groupings: {
    stage: {
      field: 'status',
      options: firmClientStatuses,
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
    stage: { on: 'selection', choices: firmClientStatuses, icon: 'phase' },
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
  labels: legal7Texts.labels,
  texts: legal7Texts.texts,
})

const firmClientAppearance = defineStatusAppearance({
  active: 'active',
  defaulting: 'defaulting',
  inactive: 'inactive',
  prospect: 'prospect',
})

export const firmClientStatusOptions = firmClientStatuses.map((value) => ({
  ...firmClientAppearance[value],
  label: legal7Texts.labels.options.stage[value],
  value,
}))

export const firmClientsRules: CollectionRules<FirmClient> = {
  definition: firmClientsCollection,
  fields: { since: 'clientSince' },
  groups: { owner: legalOwnerIds },
  inView: ({ kind }, view) => view === 'all' || kind === view,
}

export const firmClients: FirmClient[] = [
  {
    activeCases: 3,
    clientSince: '2021-03-10',
    contact: { email: 'juridico@moinhosantaclara.com.br', name: 'Marta Lins' },
    contracts: 2,
    id: 'company:21',
    kind: 'company',
    ownerId: 'beatriz',
    status: 'active',
    title: 'Moinho Santa Clara Ltda.',
  },
  {
    activeCases: 2,
    clientSince: '2023-08-01',
    contact: { email: 'contratos@transvale.com.br', name: 'Jorge Saad' },
    contracts: 1,
    id: 'company:22',
    kind: 'company',
    ownerId: 'rafael',
    status: 'defaulting',
    title: 'TransVale Logística S.A.',
  },
  {
    activeCases: 1,
    clientSince: '2024-02-19',
    contact: null,
    contracts: 1,
    id: 'person:11',
    kind: 'person',
    ownerId: 'camila',
    status: 'active',
    title: 'Helena Prado',
  },
  {
    activeCases: 0,
    clientSince: null,
    contact: { email: 'otavio@meireles.adv.br', name: 'Otávio Meireles' },
    contracts: 0,
    id: 'person:12',
    kind: 'person',
    ownerId: null,
    status: 'prospect',
    title: 'Otávio Meireles',
  },
]
