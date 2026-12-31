import { legal5Texts } from '@tc96/locales/pt-BR/blocks/data/legal'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'
import { legalClientIds, legalOwnerIds } from './legal.ts'

const contractStatuses = ['draft', 'review', 'signed', 'expired'] as const

interface Contract {
  amount: number | null
  clients: string[]
  code: string
  counterparty: string
  endsOn: string | null
  id: string
  ownerId: string | null
  readOnly?: boolean
  status: (typeof contractStatuses)[number]
  title: string
  type: 'fees' | 'lease' | 'nda' | 'partnership' | 'services'
}

export const contractsCollection = defineCollection({
  key: 'legal-contracts',
  record: { type: collectionType<Contract>(), key: 'id', label: 'title' },
  layouts: { datatable: true, kanban: { groupBy: 'stage' } },
  views: { items: ['all'], saved: true },
  columns: [
    { id: 'title', sort: 'title', size: 320, loading: 'title' },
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
    {
      id: 'endsOn',
      sort: 'endsOn',
      size: 150,
      hideable: true,
      icon: 'fatalDate',
    },
    { id: 'amount', sort: 'amount', size: 140, hideable: true, icon: 'amount' },
  ],
  sorts: ['recent', 'title', 'endsOn', 'amount'],
  filters: {
    stage: { options: contractStatuses, multiple: true, icon: 'status' },
    owner: { options: 'people', icon: 'person' },
    client: { options: 'clients', icon: 'client' },
  },
  groupings: {
    stage: {
      field: 'status',
      options: contractStatuses,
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
    stage: { on: 'selection', choices: contractStatuses, icon: 'phase' },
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
  labels: legal5Texts.labels,
  texts: legal5Texts.texts,
})

const contractAppearance = defineStatusAppearance({
  draft: 'draft',
  expired: 'expired',
  review: 'in-review',
  signed: 'signed',
})

export const contractStatusOptions = contractStatuses.map((value) => ({
  ...contractAppearance[value],
  label: legal5Texts.labels.options.stage[value],
  value,
}))

export const contractsRules: CollectionRules<Contract> = {
  definition: contractsCollection,
  fields: { client: legalClientIds },
  groups: { owner: legalOwnerIds },
}

export const contracts: Contract[] = [
  {
    amount: 48_000,
    clients: ['Moinho Santa Clara Ltda.'],
    code: 'CT-2026-014',
    counterparty: 'Cereais do Vale S.A.',
    endsOn: '2027-03-31',
    id: 'ct-801',
    ownerId: 'beatriz',
    status: 'signed',
    title: 'Fornecimento de trigo',
    type: 'services',
  },
  {
    amount: null,
    clients: ['TransVale Logística S.A.'],
    code: 'CT-2026-021',
    counterparty: 'Rota Sul Transportes',
    endsOn: null,
    id: 'ct-802',
    ownerId: 'rafael',
    status: 'review',
    title: 'Acordo de confidencialidade',
    type: 'nda',
  },
  {
    amount: 12_500,
    clients: ['Helena Prado'],
    code: 'CT-2026-030',
    counterparty: 'Imobiliária Centro',
    endsOn: '2028-01-15',
    id: 'ct-803',
    ownerId: 'camila',
    status: 'draft',
    title: 'Locação de loja no centro',
    type: 'lease',
  },
  {
    amount: 9_000,
    clients: ['Clínica Vida Plena'],
    code: 'CT-2025-077',
    counterparty: 'Laboratório Alfa',
    endsOn: '2026-10-31',
    id: 'ct-804',
    ownerId: null,
    status: 'expired',
    title: 'Parceria para exames',
    type: 'partnership',
  },
]
