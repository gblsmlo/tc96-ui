import { legal6Texts } from '@tc96/locales/pt-BR/blocks/data/legal'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'
import { legalClientIds, legalOwnerIds } from './legal.ts'

const feeStatuses = ['active', 'closed'] as const

interface Fee {
  amount: number | null
  billingModel: 'contingency' | 'fixed' | 'hourly' | 'other' | 'subscription'
  clients: string[]
  id: string
  ownerId: string | null
  readOnly?: boolean
  status: (typeof feeStatuses)[number]
  title: string
}

export const feesCollection = defineCollection({
  key: 'legal-fees',
  record: { type: collectionType<Fee>(), key: 'id', label: 'title' },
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
    stage: { options: feeStatuses, multiple: true, icon: 'status' },
    owner: { options: 'people', icon: 'person' },
    client: { options: 'clients', icon: 'client' },
  },
  groupings: {
    stage: {
      field: 'status',
      options: feeStatuses,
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
    stage: { on: 'selection', choices: feeStatuses, icon: 'phase' },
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
  labels: legal6Texts.labels,
  texts: legal6Texts.texts,
})

const feeAppearance = defineStatusAppearance({
  active: 'active',
  closed: 'closed',
})

export const feeStatusOptions = feeStatuses.map((value) => ({
  ...feeAppearance[value],
  label: legal6Texts.labels.options.stage[value],
  value,
}))

export const feesRules: CollectionRules<Fee> = {
  definition: feesCollection,
  fields: { client: legalClientIds },
  groups: { owner: legalOwnerIds },
}

export const fees: Fee[] = [
  {
    amount: 15_000,
    billingModel: 'subscription',
    clients: ['Moinho Santa Clara Ltda.'],
    id: 'fee-901',
    ownerId: 'beatriz',
    status: 'active',
    title: 'Assessoria contenciosa mensal',
  },
  {
    amount: null,
    billingModel: 'contingency',
    clients: ['TransVale Logística S.A.'],
    id: 'fee-902',
    ownerId: 'rafael',
    status: 'active',
    title: 'Êxito na reclamação trabalhista',
  },
  {
    amount: 3_800,
    billingModel: 'fixed',
    clients: ['Helena Prado'],
    id: 'fee-903',
    ownerId: 'camila',
    status: 'closed',
    title: 'Revisão de contrato de locação',
  },
  {
    amount: 450,
    billingModel: 'hourly',
    clients: ['Clínica Vida Plena'],
    id: 'fee-904',
    ownerId: 'thiago',
    status: 'active',
    title: 'Consultoria regulatória',
  },
]
