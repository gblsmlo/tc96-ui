import { revenue1Texts } from '@tc96/locales/pt-BR/blocks/data/revenue'
import { collectionType, defineCollection } from '@tc96/patterns'
import {
  priorityAppearance,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import type { CollectionRules } from '../../shared/collection-records.ts'

const { labels, texts } = revenue1Texts
const { risks, stages } = texts

interface Renewal {
  arr: number
  dueInDays: number
  health: number
  healthLevel: keyof typeof texts.health
  id: string
  name: string
  openable?: boolean
  ownerId: string
  renewalDate: string
  risk: keyof typeof risks
  segment: keyof typeof texts.segments
  stage: keyof typeof stages
  upside: number
  urgency: 'critical' | 'later' | 'soon'
}

export const renewalsCollection = defineCollection({
  key: 'revenue-renewals',
  record: {
    type: collectionType<Renewal>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'account', sort: 'account', size: 300, loading: 'title' },
    { id: 'renewal', sort: 'renewal', size: 150, hideable: true },
    { id: 'arr', sort: 'arr', size: 190, hideable: true },
    { id: 'health', sort: 'health', size: 150, hideable: true },
    { id: 'stage', sort: 'stage', size: 180, hideable: true, loading: 'badge' },
    { id: 'risk', sort: 'risk', size: 120, hideable: true, loading: 'badge' },
  ],
  views: { saved: true },
  sorts: ['account', 'renewal', 'arr', 'health', 'stage', 'risk'],
  actions: {
    assignOwner: { on: 'selection', icon: 'assignOwner', choices: 'owners' },
    moveStage: { on: 'selection', icon: 'moveStage', choices: 'stages' },
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  defaults: { pageSize: 20 },
  selection: true,
  savePreference: true,
  density: true,
  labels,
  texts,
})

export const renewalsRules: CollectionRules<Renewal> = {
  definition: renewalsCollection,
  fields: {
    account: 'name',
    assignOwner: 'ownerId',
    moveStage: 'stage',
    renewal: 'renewalDate',
  },
  groups: {
    risk: ['critical', 'high', 'medium', 'low'],
    stage: ['preparing', 'commercial-review', 'legal-review', 'signed'],
  },
}

export const renewalOwners = [
  { id: 'maya', label: 'Maya Pereira' },
  { id: 'nina', label: 'Nina Santos' },
  { id: 'jonas', label: 'Jonas Lima' },
  { id: 'priya', label: 'Priscila Menezes' },
  { id: 'omar', label: 'Omar Haddad' },
].map((owner) => ({ ...owner, imageUrl: avatarUrl(owner.label) }))

export const renewalStages = [
  { id: 'preparing', label: stages.preparing },
  { id: 'commercial-review', label: stages['commercial-review'] },
  { id: 'legal-review', label: stages['legal-review'] },
  { id: 'signed', label: stages.signed },
]

export const renewalStageOptions = [
  { ...statusAppearance.todo, label: stages.preparing, value: 'preparing' },
  {
    ...statusAppearance['in-review'],
    label: stages['commercial-review'],
    value: 'commercial-review',
  },
  {
    ...statusAppearance['in-review'],
    label: stages['legal-review'],
    value: 'legal-review',
  },
  { ...statusAppearance.done, label: stages.signed, value: 'signed' },
]

export const renewalRiskOptions = [
  { ...priorityAppearance.urgent, label: risks.critical, value: 'critical' },
  { ...priorityAppearance.high, label: risks.high, value: 'high' },
  { ...priorityAppearance.medium, label: risks.medium, value: 'medium' },
  { ...priorityAppearance.low, label: risks.low, value: 'low' },
]

export const renewalSavedViews = [
  { id: 'all', label: 'Todas as renovações', settings: {} },
  {
    id: 'quarter',
    label: 'Próximo trimestre',
    settings: { sort: { direction: 'asc', id: 'renewal' } },
  },
  {
    id: 'risk',
    label: 'Em risco',
    settings: { sort: { direction: 'asc', id: 'risk' } },
  },
] as const

export const renewals: Renewal[] = [
  {
    id: 'atlas',
    name: 'Atlas Pagamentos',
    segment: 'enterprise',
    ownerId: 'maya',
    renewalDate: '2026-12-01',
    dueInDays: 7,
    urgency: 'critical',
    arr: 420000,
    upside: 95000,
    health: 0.46,
    healthLevel: 'at-risk',
    stage: 'legal-review',
    risk: 'critical',
  },
  {
    id: 'base-nuvem',
    name: 'Base Nuvem',
    segment: 'enterprise',
    ownerId: 'nina',
    renewalDate: '2026-12-06',
    dueInDays: 12,
    urgency: 'critical',
    arr: 365000,
    upside: 120000,
    health: 0.58,
    healthLevel: 'watchlist',
    stage: 'commercial-review',
    risk: 'high',
  },
  {
    id: 'cobalto',
    name: 'Cobalto Dados',
    segment: 'scale',
    ownerId: 'jonas',
    renewalDate: '2026-12-15',
    dueInDays: 21,
    urgency: 'soon',
    arr: 182000,
    upside: 42000,
    health: 0.42,
    healthLevel: 'at-risk',
    stage: 'legal-review',
    risk: 'critical',
  },
  {
    id: 'delta',
    name: 'Delta Logística',
    segment: 'scale',
    ownerId: 'jonas',
    renewalDate: '2026-12-18',
    dueInDays: 24,
    urgency: 'soon',
    arr: 148000,
    upside: 86000,
    health: 0.63,
    healthLevel: 'watchlist',
    stage: 'preparing',
    risk: 'high',
  },
  {
    id: 'eixo',
    name: 'Eixo Saúde',
    segment: 'mid-market',
    ownerId: 'priya',
    renewalDate: '2026-12-23',
    dueInDays: 29,
    urgency: 'soon',
    arr: 376000,
    upside: 120000,
    health: 0.58,
    healthLevel: 'watchlist',
    stage: 'commercial-review',
    risk: 'high',
  },
  {
    id: 'faro',
    name: 'Faro Educação',
    segment: 'scale',
    ownerId: 'omar',
    renewalDate: '2026-12-24',
    dueInDays: 30,
    urgency: 'soon',
    arr: 161000,
    upside: 98000,
    health: 0.74,
    healthLevel: 'watchlist',
    stage: 'preparing',
    risk: 'medium',
  },
  {
    id: 'granito',
    name: 'Granito Seguros',
    segment: 'enterprise',
    ownerId: 'priya',
    renewalDate: '2026-12-31',
    dueInDays: 37,
    urgency: 'later',
    arr: 515000,
    upside: 0,
    health: 0.54,
    healthLevel: 'at-risk',
    stage: 'commercial-review',
    risk: 'high',
  },
  {
    id: 'horizonte',
    name: 'Horizonte Energia',
    segment: 'enterprise',
    ownerId: 'priya',
    renewalDate: '2027-01-07',
    dueInDays: 44,
    urgency: 'later',
    arr: 193000,
    upside: 42000,
    health: 0.67,
    healthLevel: 'watchlist',
    stage: 'preparing',
    risk: 'medium',
  },
  {
    id: 'indigo',
    name: 'Índigo Varejo',
    segment: 'mid-market',
    ownerId: 'maya',
    renewalDate: '2027-01-07',
    dueInDays: 44,
    urgency: 'later',
    arr: 92000,
    upside: 18000,
    health: 0.82,
    healthLevel: 'healthy',
    stage: 'preparing',
    risk: 'low',
  },
  {
    id: 'jade',
    name: 'Jade Agro',
    segment: 'mid-market',
    ownerId: 'nina',
    renewalDate: '2027-01-15',
    dueInDays: 52,
    urgency: 'later',
    arr: 128000,
    upside: 24000,
    health: 0.71,
    healthLevel: 'watchlist',
    stage: 'preparing',
    risk: 'medium',
  },
  {
    id: 'kappa',
    name: 'Kappa Mídia',
    segment: 'scale',
    ownerId: 'omar',
    renewalDate: '2027-01-24',
    dueInDays: 61,
    urgency: 'later',
    arr: 74000,
    upside: 12000,
    health: 0.88,
    healthLevel: 'healthy',
    stage: 'signed',
    risk: 'low',
  },
  {
    id: 'lume',
    name: 'Lume Telecom',
    segment: 'enterprise',
    ownerId: 'maya',
    renewalDate: '2027-02-07',
    dueInDays: 75,
    urgency: 'later',
    arr: 288000,
    upside: 54000,
    health: 0.79,
    healthLevel: 'healthy',
    stage: 'signed',
    risk: 'low',
  },
]
