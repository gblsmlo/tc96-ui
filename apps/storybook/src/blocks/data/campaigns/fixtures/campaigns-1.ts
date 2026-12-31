import { campaigns1Texts } from '@tc96/locales/pt-BR/blocks/data/campaigns'
import { collectionType, defineCollection } from '@tc96/patterns'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'

const { labels, texts } = campaigns1Texts
const { status: statuses } = labels.options

interface Campaign {
  budgetShare: number
  costPerResult: number
  costPerResultDelta: number
  cpc: number
  ctr: number
  id: string
  impressions: number
  name: string
  newBuyers: number
  objective: keyof typeof labels.options.objective
  openable?: boolean
  provider: 'google' | 'meta' | 'tiktok'
  reachesTarget: boolean
  results: number
  resultsDelta: number
  roas: number
  roasTarget: number
  spend: number
  status: keyof typeof statuses
  trend: number[]
}

export const campaignsCollection = defineCollection({
  key: 'campaigns',
  record: {
    type: collectionType<Campaign>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: {
    datatable: true,
    kanban: {
      groupBy: 'status',
      fields: [
        { id: 'objective' },
        { id: 'spend' },
        { id: 'results' },
        { id: 'costPerResult' },
        { id: 'roas' },
      ],
    },
  },
  views: { all: true, saved: true },
  columns: [
    { id: 'campaign', sort: 'campaign', size: 300, loading: 'title' },
    {
      id: 'status',
      sort: 'status',
      size: 180,
      hideable: true,
      loading: 'badge',
    },
    { id: 'objective', sort: 'objective', size: 160, hideable: true },
    { id: 'spend', sort: 'spend', size: 220, hideable: true },
    { id: 'impressions', sort: 'impressions', size: 140, hideable: true },
    { id: 'ctr', sort: 'ctr', size: 100, hideable: true },
    { id: 'cpc', sort: 'cpc', size: 110, hideable: true },
    { id: 'results', sort: 'results', size: 170, hideable: true },
    { id: 'costPerResult', sort: 'costPerResult', size: 190, hideable: true },
    { id: 'roas', sort: 'roas', size: 170, hideable: true },
    { id: 'newBuyers', sort: 'newBuyers', size: 190, hideable: true },
    { id: 'trend', size: 130, hideable: true },
  ],
  sorts: [
    'campaign',
    'status',
    'objective',
    'spend',
    'impressions',
    'ctr',
    'cpc',
    'results',
    'costPerResult',
    'roas',
    'newBuyers',
  ],
  filters: {
    status: {
      options: ['active', 'learning', 'paused', 'ended'],
      icon: 'status',
    },
    objective: {
      options: [
        'awareness',
        'traffic',
        'engagement',
        'leads',
        'app-promotion',
        'sales',
      ],
      icon: 'objective',
    },
    provider: { options: ['meta', 'google', 'tiktok'], icon: 'provider' },
  },
  groupings: {
    status: {
      field: 'status',
      options: ['active', 'learning', 'paused', 'ended'],
      movable: true,
    },
    provider: {
      field: 'provider',
      options: ['meta', 'google', 'tiktok'],
      movable: true,
    },
  },
  groupLayouts: ['kanban'],
  actions: {
    open: { on: 'selection', icon: 'open', max: 1 },
    duplicate: { on: 'selection', icon: 'duplicate' },
    exportSelected: { on: 'selection', icon: 'export' },
    pause: { on: 'selection', icon: 'pause', tone: 'destructive' },
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20 },
  density: true,
  labels,
  texts,
})

export const campaignsRules: CollectionRules<Campaign> = {
  definition: campaignsCollection,
  fields: { campaign: 'name' },
}

export const campaignStatusOptions = [
  {
    ...statusAppearance['in-progress'],
    label: statuses.active,
    value: 'active',
  },
  {
    ...statusAppearance['in-review'],
    label: statuses.learning,
    value: 'learning',
  },
  { ...statusAppearance.todo, label: statuses.paused, value: 'paused' },
  { ...statusAppearance.done, label: statuses.ended, value: 'ended' },
]

export const campaignSavedViews = [
  {
    id: 'active-sales',
    label: 'Vendas ativas por ROAS',
    settings: {
      filters: { objective: 'sales', status: 'active' },
      sort: { direction: 'desc', id: 'roas' },
    },
  },
  {
    id: 'active-awareness',
    label: 'Reconhecimento ativo',
    settings: {
      filters: { objective: 'awareness', status: 'active' },
      sort: { direction: 'desc', id: 'impressions' },
    },
  },
  {
    id: 'active-meta',
    label: 'Meta ativa por valor gasto',
    settings: {
      filters: { provider: 'meta', status: 'active' },
      sort: { direction: 'desc', id: 'spend' },
    },
  },
] as const

export const campaigns: Campaign[] = [
  {
    id: 'c01',
    name: 'Liquidação de Primavera',
    provider: 'google',
    objective: 'sales',
    status: 'active',
    spend: 48200,
    budgetShare: 0.8033,
    impressions: 612000,
    ctr: 0.0412,
    cpc: 1.91,
    results: 1240,
    resultsDelta: 0.082,
    costPerResult: 38.87,
    costPerResultDelta: -0.041,
    roas: 5.2,
    roasTarget: 4.5,
    reachesTarget: true,
    newBuyers: 0.46,
    trend: [
      120, 133, 143, 148, 147, 142, 136, 130, 128, 132, 140, 152, 165, 176,
    ],
  },
  {
    id: 'c02',
    name: 'Remarketing Carrinho',
    provider: 'meta',
    objective: 'sales',
    status: 'active',
    spend: 21400,
    budgetShare: 0.7133,
    impressions: 1180000,
    ctr: 0.0121,
    cpc: 1.5,
    results: 860,
    resultsDelta: 0.034,
    costPerResult: 24.88,
    costPerResultDelta: -0.012,
    roas: 6.8,
    roasTarget: 5,
    reachesTarget: true,
    newBuyers: 0.12,
    trend: [
      138, 142, 141, 135, 127, 119, 115, 115, 121, 131, 142, 152, 157, 158,
    ],
  },
  {
    id: 'c03',
    name: 'Lançamento Linha Verão',
    provider: 'meta',
    objective: 'awareness',
    status: 'active',
    spend: 63500,
    budgetShare: 0.9071,
    impressions: 5240000,
    ctr: 0.0068,
    cpc: 1.78,
    results: 910,
    resultsDelta: -0.057,
    costPerResult: 69.78,
    costPerResultDelta: 0.093,
    roas: 3.1,
    roasTarget: 4,
    reachesTarget: false,
    newBuyers: 0.71,
    trend: [
      142, 134, 123, 112, 103, 99, 101, 106, 114, 122, 125, 124, 117, 106,
    ],
  },
  {
    id: 'c04',
    name: 'Marca Própria no Buscador',
    provider: 'google',
    objective: 'traffic',
    status: 'active',
    spend: 12900,
    budgetShare: 0.645,
    impressions: 148000,
    ctr: 0.0795,
    cpc: 1.1,
    results: 540,
    resultsDelta: 0.021,
    costPerResult: 23.89,
    costPerResultDelta: 0.008,
    roas: 7.4,
    roasTarget: 6,
    reachesTarget: true,
    newBuyers: 0.29,
    trend: [
      132, 123, 116, 114, 117, 125, 135, 146, 153, 155, 152, 144, 135, 128,
    ],
  },
  {
    id: 'c05',
    name: 'Vídeo Institucional Outono',
    provider: 'google',
    objective: 'awareness',
    status: 'learning',
    spend: 18700,
    budgetShare: 0.748,
    impressions: 1960000,
    ctr: 0.0054,
    cpc: 1.77,
    results: 210,
    resultsDelta: 0.152,
    costPerResult: 89.05,
    costPerResultDelta: -0.118,
    roas: 2.2,
    roasTarget: 3.5,
    reachesTarget: false,
    newBuyers: 0.83,
    trend: [
      118, 117, 121, 129, 141, 154, 163, 168, 168, 163, 156, 149, 146, 148,
    ],
  },
  {
    id: 'c06',
    name: 'Cadastro Black Friday',
    provider: 'meta',
    objective: 'leads',
    status: 'active',
    spend: 3200,
    budgetShare: 0.64,
    impressions: 214000,
    ctr: 0.0187,
    cpc: 0.8,
    results: 430,
    resultsDelta: 0.067,
    costPerResult: 7.44,
    costPerResultDelta: -0.025,
    roas: 12.6,
    roasTarget: 9,
    reachesTarget: true,
    newBuyers: 0.08,
    trend: [
      118, 124, 134, 145, 154, 158, 158, 152, 143, 135, 130, 129, 134, 143,
    ],
  },
  {
    id: 'c07',
    name: 'Parceiros de Afiliados',
    provider: 'tiktok',
    objective: 'sales',
    status: 'paused',
    spend: 15800,
    budgetShare: 0.7182,
    impressions: 1420000,
    ctr: 0.0083,
    cpc: 1.34,
    results: 320,
    resultsDelta: -0.121,
    costPerResult: 49.38,
    costPerResultDelta: 0.156,
    roas: 2.9,
    roasTarget: 4,
    reachesTarget: false,
    newBuyers: 0.52,
    trend: [133, 140, 146, 148, 145, 137, 125, 113, 103, 98, 99, 104, 111, 118],
  },
  {
    id: 'c08',
    name: 'Influenciadores Micro',
    provider: 'tiktok',
    objective: 'engagement',
    status: 'active',
    spend: 27300,
    budgetShare: 0.8531,
    impressions: 2310000,
    ctr: 0.0142,
    cpc: 0.83,
    results: 590,
    resultsDelta: 0.045,
    costPerResult: 46.27,
    costPerResultDelta: 0.017,
    roas: 4.1,
    roasTarget: 4,
    reachesTarget: true,
    newBuyers: 0.64,
    trend: [
      153, 159, 160, 155, 147, 138, 131, 128, 130, 138, 148, 158, 165, 168,
    ],
  },
  {
    id: 'c09',
    name: 'Shopping Produtos Destaque',
    provider: 'google',
    objective: 'sales',
    status: 'active',
    spend: 39100,
    budgetShare: 0.8689,
    impressions: 1050000,
    ctr: 0.0236,
    cpc: 1.58,
    results: 1130,
    resultsDelta: 0.019,
    costPerResult: 34.6,
    costPerResultDelta: 0.006,
    roas: 5.8,
    roasTarget: 5,
    reachesTarget: true,
    newBuyers: 0.34,
    trend: [
      162, 160, 153, 145, 139, 136, 138, 146, 157, 169, 178, 183, 182, 177,
    ],
  },
  {
    id: 'c10',
    name: 'Reativação Base Inativa',
    provider: 'meta',
    objective: 'leads',
    status: 'ended',
    spend: 2100,
    budgetShare: 0.84,
    impressions: 126000,
    ctr: 0.0164,
    cpc: 1.02,
    results: 150,
    resultsDelta: -0.032,
    costPerResult: 14,
    costPerResultDelta: 0.044,
    roas: 8.3,
    roasTarget: 8,
    reachesTarget: true,
    newBuyers: 0.05,
    trend: [
      154, 144, 134, 128, 127, 131, 139, 149, 156, 159, 157, 151, 141, 130,
    ],
  },
  {
    id: 'c11',
    name: 'Vídeo Curto Vertical',
    provider: 'tiktok',
    objective: 'awareness',
    status: 'active',
    spend: 31800,
    budgetShare: 0.795,
    impressions: 3870000,
    ctr: 0.0091,
    cpc: 0.9,
    results: 480,
    resultsDelta: 0.098,
    costPerResult: 66.25,
    costPerResultDelta: -0.067,
    roas: 3.6,
    roasTarget: 3.5,
    reachesTarget: true,
    newBuyers: 0.77,
    trend: [
      140, 136, 136, 142, 152, 164, 175, 182, 184, 181, 174, 166, 160, 159,
    ],
  },
  {
    id: 'c12',
    name: 'Remarketing Dinâmico',
    provider: 'meta',
    objective: 'app-promotion',
    status: 'learning',
    spend: 9400,
    budgetShare: 0.6267,
    impressions: 684000,
    ctr: 0.0109,
    cpc: 1.26,
    results: 190,
    resultsDelta: 0.206,
    costPerResult: 49.47,
    costPerResultDelta: -0.083,
    roas: 3.3,
    roasTarget: 4.5,
    reachesTarget: false,
    newBuyers: 0.18,
    trend: [
      135, 141, 151, 164, 176, 184, 188, 186, 181, 174, 169, 167, 171, 180,
    ],
  },
]
