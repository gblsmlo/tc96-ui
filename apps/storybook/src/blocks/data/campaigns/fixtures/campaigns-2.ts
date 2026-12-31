import { campaigns2Texts } from '@tc96/locales/pt-BR/blocks/data/campaigns'
import { collectionType, defineCollection } from '@tc96/patterns'
import {
  type StatusCategory,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'

const { labels, texts } = campaigns2Texts
const { learning, statuses } = texts

type AdLevel = keyof typeof texts.levels
type AdStatus = keyof typeof statuses

interface AdNode {
  ads?: number
  budget?: { amount: number; period: keyof typeof texts.budgetPeriods }
  children?: readonly AdNode[]
  destination?: keyof typeof texts.destinations
  id: string
  learning?: 'learning' | 'learning-limited'
  name: string
  objective?: keyof typeof labels.options.objective
  openable?: boolean
  platforms?: readonly (keyof typeof texts.platforms)[]
  status?: AdStatus
}

export interface AdRecord extends AdNode {
  budgetShare: number
  children?: readonly AdRecord[]
  costPerResult?: number
  costPerResultDelta?: number
  impressions: number
  level: AdLevel
  newBuyers?: number
  reach: number
  reachesTarget?: boolean
  results: number
  resultsDelta?: number
  roas?: number
  roasTarget?: number
  spend: number
  status: AdStatus
}

const adStatuses = [
  'active',
  'paused',
  'in-process',
  'with-issues',
  'archived',
] as const

const adObjectives = [
  'awareness',
  'traffic',
  'engagement',
  'leads',
  'app-promotion',
  'sales',
] as const

const adPlatforms = [
  'facebook',
  'instagram',
  'messenger',
  'whatsapp',
  'threads',
  'audience-network',
] as const

export const adsCollection = defineCollection({
  key: 'campaigns-2',
  record: {
    type: collectionType<AdRecord>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
    subRecords: { field: 'children', hideable: true },
  },
  layouts: {
    datatable: true,
    kanban: {
      groupBy: 'status',
      fields: [
        { id: 'objective' },
        { id: 'budget' },
        { id: 'spend' },
        { id: 'results' },
        { id: 'costPerResult' },
        { id: 'roas' },
      ],
    },
  },
  views: { all: true, saved: true },
  columns: [
    { id: 'name', sort: 'name', size: 340, loading: 'title' },
    {
      id: 'status',
      sort: 'status',
      size: 210,
      hideable: true,
      loading: 'badge',
    },
    { id: 'objective', sort: 'objective', size: 150, hideable: true },
    { id: 'platforms', size: 160, hideable: true },
    { id: 'destination', size: 150, hideable: true },
    { id: 'budget', size: 210, hideable: true },
    { id: 'spend', sort: 'spend', size: 220, hideable: true },
    { id: 'impressions', sort: 'impressions', size: 130, hideable: true },
    { id: 'reach', sort: 'reach', size: 120, hideable: true },
    { id: 'results', sort: 'results', size: 170, hideable: true },
    { id: 'costPerResult', sort: 'costPerResult', size: 190, hideable: true },
    { id: 'roas', sort: 'roas', size: 170, hideable: true },
    { id: 'newBuyers', sort: 'newBuyers', size: 190, hideable: true },
  ],
  sorts: [
    'name',
    'status',
    'objective',
    'spend',
    'impressions',
    'reach',
    'results',
    'costPerResult',
    'roas',
    'newBuyers',
  ],
  filters: {
    status: { options: adStatuses, icon: 'status' },
    objective: { options: adObjectives, icon: 'objective' },
    platform: { options: adPlatforms, icon: 'platform' },
  },
  groupings: {
    status: { field: 'status', options: adStatuses, movable: true },
    objective: { field: 'objective', options: adObjectives, movable: true },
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

export const adsRules: CollectionRules<AdRecord> = {
  definition: adsCollection,
  fields: {
    platform: ({ children = [] }) =>
      children.flatMap(({ platforms = adPlatforms }) => platforms),
  },
}

export function withAdStatus(campaign: AdRecord, to: string | null) {
  const status = adStatuses.find((option) => option === to)
  if (status !== 'active' && status !== 'paused') return campaign
  const [from, held] =
    status === 'active'
      ? (['campaign-paused', 'active'] as const)
      : (['active', 'campaign-paused'] as const)
  const follow = (record: AdRecord): AdRecord => ({
    ...record,
    children: record.children?.map(follow),
    status: record.status === from ? held : record.status,
  })
  return { ...campaign, children: campaign.children?.map(follow), status }
}

const optionOf = (value: string, label: string, category: StatusCategory) => ({
  ...statusAppearance[category],
  label,
  value,
})

export const adStatusOptions = [
  optionOf('active', statuses.active, 'in-progress'),
  optionOf('paused', statuses.paused, 'todo'),
  optionOf('ad-set-paused', statuses['ad-set-paused'], 'todo'),
  optionOf('campaign-paused', statuses['campaign-paused'], 'todo'),
  optionOf('in-process', statuses['in-process'], 'in-review'),
  optionOf('pending-review', statuses['pending-review'], 'in-review'),
  optionOf('learning', learning.learning, 'in-review'),
  optionOf('learning-limited', learning.fail, 'in-review'),
  optionOf('with-issues', statuses['with-issues'], 'blocked'),
  optionOf('disapproved', statuses.disapproved, 'blocked'),
  optionOf('archived', statuses.archived, 'done'),
]

export const adSavedViews = [
  {
    id: 'active-sales',
    label: 'Vendas ativas por ROAS',
    settings: {
      filters: { objective: 'sales', status: 'active' },
      sort: { direction: 'desc', id: 'roas' },
    },
  },
  {
    id: 'whatsapp-engagement',
    label: 'Conversas no WhatsApp',
    settings: {
      filters: {
        objective: 'engagement',
        platform: 'whatsapp',
        status: 'active',
      },
      sort: { direction: 'asc', id: 'costPerResult' },
    },
  },
  {
    id: 'active-instagram',
    label: 'Instagram ativo por resultados',
    settings: {
      filters: { platform: 'instagram', status: 'active' },
      sort: { direction: 'desc', id: 'results' },
    },
  },
] as const

const adNumbers: Readonly<Record<string, readonly number[]>> = {
  m1: [22500, 0.5, 1043000, 352050, 590, 38.14, 0.102, 0.204],
  'm1-1': [17400, 0.39, 775000, 258000, 502, 34.66, 0.002, 0.024],
  'm1-1-1': [9800, 0.22, 412000, 148000, 312, 31.41, -0.044, 0.091],
  'm1-1-2': [6400, 0.14, 305000, 121000, 171, 37.43, 0.078, -0.05],
  'm1-1-3': [1200, 0.03, 58000, 31000, 19, 63.16, 0.166, -0.208],
  'm1-2': [5100, 0.11, 268000, 151360, 88, 57.95],
  'm1-2-1': [5100, 0.11, 268000, 176000, 88, 57.95],
  'm1-2-2': [0, 0, 0, 0, 0],
  m7: [12500, 0.83, 344000, 78260, 405, 30.86, 0.048, -0.01],
  'm7-1': [12500, 0.83, 344000, 78260, 405, 30.86, 0.048, -0.01],
  'm7-1-1': [8600, 0.57, 226000, 54000, 274, 31.39, 0.114, -0.058],
  'm7-1-2': [3900, 0.26, 118000, 37000, 131, 29.77, -0.088, 0.11],
  m2: [9150, 0.73, 431000, 162850, 981, 9.33, -0.022, 0.028],
  'm2-1': [8000, 0.89, 367000, 151360, 940, 8.51, -0.034, 0.035],
  'm2-1-1': [4300, 0.48, 196000, 92000, 538, 7.99, -0.068, 0.098],
  'm2-1-2': [3700, 0.41, 171000, 84000, 402, 9.2, 0.012, -0.038],
  'm2-2': [1150, 0.32, 64000, 38000, 41, 28.05, 0.173, -0.109],
  'm2-2-1': [1150, 0.32, 64000, 38000, 41, 28.05, 0.173, -0.109],
  m3: [31000, 0.78, 4250000, 1634000, 67900, 0.46, 0.024, -0.023],
  'm3-1': [31000, 0.78, 4250000, 1634000, 67900, 0.46, 0.024, -0.023],
  'm3-1-1': [21600, 0.54, 2940000, 1210000, 48200, 0.45, 0.052, -0.062],
  'm3-1-2': [9400, 0.24, 1310000, 690000, 19700, 0.48, -0.051, 0.088],
  m4: [3940, 0.56, 266000, 96681, 493, 7.99, -0.035, 0.044],
  'm4-1': [3200, 0.64, 214000, 83420, 430, 7.44, -0.05, 0.07],
  'm4-1-1': [3200, 0.64, 214000, 97000, 430, 7.44, -0.05, 0.07],
  'm4-1-2': [0, 0, 0, 0, 0],
  'm4-2': [740, 0.37, 52000, 29000, 63, 11.75, 0.082, -0.1],
  'm4-2-1': [740, 0.37, 52000, 29000, 63, 11.75, 0.082, -0.1],
  m5: [7900, 0.66, 684000, 402000, 1960, 4.03, -0.069, 0.14],
  'm5-1': [7900, 0.66, 684000, 402000, 1960, 4.03, -0.069, 0.14],
  'm5-1-1': [7900, 0.66, 684000, 402000, 1960, 4.03, -0.069, 0.14],
  m6: [5980, 1, 497000, 233000, 8140, 0.73, -0.037, 0.071],
  'm6-1': [5980, 1, 497000, 233000, 8140, 0.73, -0.037, 0.071],
  'm6-1-1': [5980, 1, 497000, 233000, 8140, 0.73, -0.037, 0.071],
}

const adSales: Readonly<Record<string, readonly number[]>> = {
  m1: [0.48, 5.2, 4.5],
  'm1-1': [0.43, 5.7, 4.5],
  'm1-1-1': [0.41, 6.4, 4.5],
  'm1-1-2': [0.48, 5.2, 4.5],
  'm1-1-3': [0.32, 2.4, 4.5],
  'm1-2': [0.75, 3.5, 4.5],
  'm1-2-1': [0.75, 3.5, 4.5],
  m7: [0.18, 5.4, 6],
  'm7-1': [0.18, 5.4, 6],
  'm7-1-1': [0.19, 5.4, 6],
  'm7-1-2': [0.16, 5.3, 6],
}

function measured(node: AdNode, level: AdLevel = 'campaign'): AdRecord {
  const [
    spend = 0,
    budgetShare = 0,
    impressions = 0,
    reach = 0,
    results = 0,
    costPerResult,
    costPerResultDelta,
    resultsDelta,
  ] = adNumbers[node.id] ?? []
  const [newBuyers, roas, roasTarget] = adSales[node.id] ?? []
  return {
    ...node,
    budgetShare,
    children: node.children?.map((child) =>
      measured(child, level === 'campaign' ? 'ad-set' : 'ad'),
    ),
    costPerResult,
    costPerResultDelta,
    impressions,
    level,
    newBuyers,
    reach,
    reachesTarget: Number(roas) >= Number(roasTarget),
    results,
    resultsDelta,
    roas,
    roasTarget,
    spend,
    status: node.status ?? 'active',
  }
}

const adAccount: AdNode[] = [
  {
    id: 'm1',
    name: 'Liquidação de Primavera',
    objective: 'sales',
    budget: { amount: 1500, period: 'daily' },
    ads: 5,
    children: [
      {
        id: 'm1-1',
        name: 'Compradores dos últimos 180 dias',
        destination: 'website',
        platforms: ['facebook', 'instagram'],
        children: [
          { id: 'm1-1-1', name: 'Carrossel de mais vendidos' },
          { id: 'm1-1-2', name: 'Vídeo de 15 segundos' },
          { id: 'm1-1-3', name: 'Imagem com cupom', status: 'paused' },
        ],
      },
      {
        id: 'm1-2',
        name: 'Público semelhante a 1%',
        destination: 'website',
        learning: 'learning',
        children: [
          { id: 'm1-2-1', name: 'Coleção de primavera' },
          {
            id: 'm1-2-2',
            name: 'Depoimento de cliente',
            status: 'pending-review',
          },
        ],
      },
    ],
  },
  {
    id: 'm7',
    name: 'Remarketing de Carrinho',
    objective: 'sales',
    budget: { amount: 500, period: 'daily' },
    ads: 2,
    children: [
      {
        id: 'm7-1',
        name: 'Abandono nos últimos 14 dias',
        destination: 'website',
        platforms: ['instagram'],
        children: [
          { id: 'm7-1-1', name: 'Lembrete com frete grátis' },
          { id: 'm7-1-2', name: 'Produtos vistos' },
        ],
      },
    ],
  },
  {
    id: 'm2',
    name: 'Atendimento pelo WhatsApp',
    objective: 'engagement',
    ads: 3,
    children: [
      {
        id: 'm2-1',
        name: 'Capital e região metropolitana',
        budget: { amount: 300, period: 'daily' },
        destination: 'whatsapp',
        platforms: ['facebook', 'instagram', 'whatsapp'],
        children: [
          { id: 'm2-1-1', name: 'Fale com um consultor' },
          { id: 'm2-1-2', name: 'Orçamento em 5 minutos' },
        ],
      },
      {
        id: 'm2-2',
        name: 'Interior do estado',
        budget: { amount: 120, period: 'daily' },
        destination: 'messenger',
        platforms: ['facebook', 'messenger'],
        learning: 'learning-limited',
        children: [{ id: 'm2-2-1', name: 'Tire suas dúvidas' }],
      },
    ],
  },
  {
    id: 'm3',
    name: 'Lançamento Linha Verão',
    status: 'paused',
    objective: 'awareness',
    budget: { amount: 40000, period: 'lifetime' },
    ads: 2,
    children: [
      {
        id: 'm3-1',
        name: 'Mulheres de 25 a 44 anos',
        status: 'campaign-paused',
        destination: 'website',
        platforms: ['facebook', 'instagram', 'threads', 'audience-network'],
        children: [
          {
            id: 'm3-1-1',
            name: 'Vídeo do lançamento',
            status: 'campaign-paused',
          },
          {
            id: 'm3-1-2',
            name: 'Bastidores da coleção',
            status: 'campaign-paused',
          },
        ],
      },
    ],
  },
  {
    id: 'm4',
    name: 'Cadastro Black Friday',
    status: 'with-issues',
    objective: 'leads',
    ads: 3,
    children: [
      {
        id: 'm4-1',
        name: 'Visitantes do site',
        budget: { amount: 5000, period: 'lifetime' },
        destination: 'on-ad',
        platforms: ['facebook', 'instagram'],
        children: [
          { id: 'm4-1-1', name: 'Formulário de lista VIP' },
          { id: 'm4-1-2', name: 'Contagem regressiva', status: 'disapproved' },
        ],
      },
      {
        id: 'm4-2',
        name: 'Seguidores do perfil',
        status: 'paused',
        budget: { amount: 2000, period: 'lifetime' },
        destination: 'instagram-direct',
        platforms: ['facebook', 'instagram'],
        children: [
          {
            id: 'm4-2-1',
            name: 'Chamada nos stories',
            status: 'ad-set-paused',
          },
        ],
      },
    ],
  },
  {
    id: 'm5',
    name: 'Instalação do App',
    objective: 'app-promotion',
    budget: { amount: 400, period: 'daily' },
    ads: 1,
    children: [
      {
        id: 'm5-1',
        name: 'Clientes sem o app',
        destination: 'app',
        children: [{ id: 'm5-1-1', name: 'Primeira compra com desconto' }],
      },
    ],
  },
  {
    id: 'm6',
    name: 'Guia de Presentes de Natal',
    status: 'archived',
    objective: 'traffic',
    budget: { amount: 6000, period: 'lifetime' },
    ads: 1,
    children: [
      {
        id: 'm6-1',
        name: 'Interesse em presentes',
        status: 'archived',
        destination: 'website',
        platforms: ['facebook', 'instagram'],
        children: [{ id: 'm6-1-1', name: 'Guia completo', status: 'archived' }],
      },
    ],
  },
]

export const adCampaigns = adAccount.map((campaign) => measured(campaign))
