import { MegaphoneIcon, TargetIcon } from '@phosphor-icons/react'
import { formatAmount } from '@tc96/core/helpers/format'
import { campaigns3Texts } from '@tc96/locales/pt-BR/blocks/data/campaigns'
import { recordPreview1CampaignTexts } from '@tc96/locales/pt-BR/blocks/records/record-preview'
import {
  collectionType,
  defineCollection,
  defineRecordGroup,
  defineRecordPreview,
} from '@tc96/patterns'
import {
  propertyIcons,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'

const { labels, texts } = campaigns3Texts
const { status: statuses } = labels.options

interface MarketingCampaign {
  budget: { cents: number; period: keyof typeof texts.budgetPeriods } | null
  code: string
  contracts: number
  conversion?: number
  endAt: string | null
  id: string
  leads: number
  name: string
  objective: keyof typeof labels.options.objective
  platform: keyof typeof labels.options.platform
  startAt: string
  status: keyof typeof statuses
}

const campaignStatuses = [
  'draft',
  'active',
  'paused',
  'ended',
  'archived',
] as const

const campaignPlatforms = ['meta', 'google_ads', 'tiktok', 'other'] as const

const campaignObjectives = [
  'awareness',
  'traffic',
  'engagement',
  'leads',
  'sales',
  'app_promotion',
] as const

export const marketingCollection = defineCollection({
  key: 'campaigns-3',
  record: {
    type: collectionType<MarketingCampaign>(),
    key: 'id',
    label: 'name',
  },
  layouts: {
    datatable: true,
    kanban: {
      groupBy: 'status',
      fields: [
        { id: 'platform' },
        { id: 'period' },
        { id: 'budget' },
        { id: 'leads' },
        { id: 'contracts' },
      ],
    },
  },
  views: { all: true, saved: true },
  columns: [
    { id: 'campaign', sort: 'campaign', size: 300, loading: 'title' },
    { id: 'platform', sort: 'platform', size: 140, hideable: true },
    { id: 'objective', sort: 'objective', size: 150, hideable: true },
    {
      id: 'status',
      sort: 'status',
      size: 140,
      hideable: true,
      loading: 'badge',
    },
    { id: 'period', sort: 'period', size: 220, hideable: true },
    { id: 'budget', size: 170, hideable: true },
    { id: 'leads', sort: 'leads', size: 80, hideable: true },
    { id: 'contracts', sort: 'contracts', size: 160, hideable: true },
  ],
  sorts: [
    'campaign',
    'platform',
    'objective',
    'status',
    'period',
    'leads',
    'contracts',
  ],
  filters: {
    status: { options: campaignStatuses, icon: 'status' },
    platform: { options: campaignPlatforms, icon: 'platform' },
    objective: { options: campaignObjectives, icon: 'objective' },
  },
  groupings: {
    status: { field: 'status', options: campaignStatuses, movable: true },
    platform: { field: 'platform', options: campaignPlatforms },
  },
  groupLayouts: ['kanban'],
  actions: {
    open: { on: 'selection', icon: 'open', max: 1 },
    exportSelected: { on: 'selection', icon: 'export' },
    pause: { on: 'selection', icon: 'pause' },
    archive: { on: 'selection', icon: 'archive', tone: 'destructive' },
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

export const marketingRules: CollectionRules<MarketingCampaign> = {
  definition: marketingCollection,
  fields: { campaign: 'name', period: 'startAt' },
}

export const marketingStatusOptions = [
  { ...statusAppearance.backlog, label: statuses.draft, value: 'draft' },
  {
    ...statusAppearance['in-progress'],
    label: statuses.active,
    value: 'active',
  },
  { ...statusAppearance.todo, label: statuses.paused, value: 'paused' },
  { ...statusAppearance.done, label: statuses.ended, value: 'ended' },
  { ...statusAppearance.canceled, label: statuses.archived, value: 'archived' },
]

export const marketingSavedViews = [
  {
    id: 'active-by-contracts',
    label: 'Ativas por contratos',
    settings: {
      filters: { status: 'active' },
      sort: { direction: 'desc', id: 'contracts' },
    },
  },
  {
    id: 'google-leads',
    label: 'Google para leads',
    settings: { filters: { objective: 'leads', platform: 'google_ads' } },
  },
] as const

const previewTexts = recordPreview1CampaignTexts.sections
const campaignTexts = previewTexts.campaign.group
const metricsTexts = previewTexts.metrics.group
const budgetTexts = previewTexts.budget.group
const destinationTexts = previewTexts.destination.group
const detailsTexts = previewTexts.details.group
const infoTexts = previewTexts.info.group

const optionsOf = (options: Readonly<Record<string, { label: string }>>) =>
  Object.entries(options).map(([value, { label }]) => ({ label, value }))

export const campaignPreviewSchema = defineRecordPreview({
  display: 'groups',
  labels: recordPreview1CampaignTexts.labels,
  sections: [
    {
      id: 'campaign',
      kind: 'group',
      group: defineRecordGroup({
        display: 'fields',
        fields: [
          {
            id: 'status',
            icon: 'status',
            kind: 'select',
            label: campaignTexts.fields.status.label,
            options: optionsOf(campaignTexts.fields.status.options),
          },
          {
            id: 'platform',
            icon: 'campaign',
            kind: 'select',
            label: campaignTexts.fields.platform.label,
            options: optionsOf(campaignTexts.fields.platform.options),
          },
          {
            id: 'objective',
            icon: 'objective',
            kind: 'select',
            label: campaignTexts.fields.objective.label,
            options: optionsOf(campaignTexts.fields.objective.options),
          },
          {
            id: 'startAt',
            calendarDay: true,
            icon: 'schedule',
            kind: 'date',
            label: campaignTexts.fields.startAt.label,
          },
          {
            id: 'endAt',
            calendarDay: true,
            icon: 'due',
            kind: 'date',
            label: campaignTexts.fields.endAt.label,
            placeholder: campaignTexts.fields.endAt.placeholder,
          },
        ],
        labels: campaignTexts.labels,
        title: campaignTexts.title,
      }),
    },
    {
      id: 'metrics',
      kind: 'group',
      group: defineRecordGroup({
        display: 'metrics',
        metrics: [
          { id: 'leads', icon: 'client', ...metricsTexts.metrics.leads },
          {
            id: 'contracts',
            icon: 'contract',
            ...metricsTexts.metrics.contracts,
          },
          {
            id: 'conversion',
            icon: 'phase',
            ...metricsTexts.metrics.conversion,
          },
        ],
        labels: metricsTexts.labels,
        title: metricsTexts.title,
      }),
    },
    {
      id: 'budget',
      kind: 'group',
      group: defineRecordGroup({
        display: 'fields',
        fields: [
          {
            id: 'budgetPeriod',
            kind: 'select',
            label: budgetTexts.fields.budgetPeriod.label,
            options: optionsOf(budgetTexts.fields.budgetPeriod.options),
            placeholder: budgetTexts.fields.budgetPeriod.placeholder,
          },
          {
            id: 'budgetCents',
            currency: 'BRL',
            kind: 'money',
            label: budgetTexts.fields.budgetCents.label,
          },
        ],
        labels: budgetTexts.labels,
        title: budgetTexts.title,
      }),
    },
    {
      id: 'destination',
      kind: 'group',
      group: defineRecordGroup({
        display: 'fields',
        fields: [
          {
            id: 'destinationKind',
            kind: 'select',
            label: destinationTexts.fields.destinationKind.label,
            options: optionsOf(destinationTexts.fields.destinationKind.options),
          },
          {
            id: 'destinationUrl',
            copyable: true,
            kind: 'text',
            label: destinationTexts.fields.destinationUrl.label,
          },
        ],
        labels: destinationTexts.labels,
        title: destinationTexts.title,
      }),
    },
    {
      id: 'details',
      kind: 'group',
      group: defineRecordGroup({
        display: 'fields',
        fields: [
          {
            id: 'code',
            copyable: true,
            kind: 'text',
            label: detailsTexts.fields.code.label,
            readOnly: true,
          },
        ],
        labels: detailsTexts.labels,
        title: detailsTexts.title,
      }),
    },
    {
      id: 'info',
      kind: 'group',
      group: defineRecordGroup({
        display: 'fields',
        fields: [
          {
            id: 'id',
            copyable: true,
            kind: 'text',
            label: infoTexts.fields.id.label,
            readOnly: true,
          },
          {
            id: 'createdAt',
            kind: 'dateTime',
            label: infoTexts.fields.createdAt.label,
            readOnly: true,
          },
        ],
        labels: infoTexts.labels,
        title: infoTexts.title,
      }),
    },
  ],
})

export const campaignPreviewIcons = {
  ...propertyIcons,
  campaign: MegaphoneIcon,
  objective: TargetIcon,
}

export const campaignPreviewValue = (campaign: MarketingCampaign) => {
  const { budget, code, contracts, conversion, id, leads } = campaign
  const { endAt, objective, platform, startAt, status } = campaign
  return {
    budget: {
      budgetCents: budget?.cents,
      budgetPeriod: budget?.period ?? null,
    },
    campaign: { endAt, objective, platform, startAt, status },
    destination: {
      destinationKind: 'landing_page',
      destinationUrl: `https://exemplo.com.br/${code}`,
    },
    details: { code },
    info: { createdAt: `${startAt}T12:00:00.000Z`, id },
    metrics:
      conversion === undefined
        ? {}
        : {
            contracts: { value: contracts },
            conversion: {
              value: formatAmount(conversion, {
                locale: 'pt-BR',
                maximumFractionDigits: 1,
                style: 'percent',
              }),
            },
            leads: { value: leads },
          },
  }
}

export const marketingCampaigns: MarketingCampaign[] = [
  {
    id: 'k01',
    name: 'Divórcio no Google',
    code: 'divorcio-google-01',
    platform: 'google_ads',
    objective: 'leads',
    status: 'active',
    startAt: '2026-10-05',
    endAt: null,
    budget: { cents: 8000, period: 'daily' },
    leads: 62,
    contracts: 11,
    conversion: 0.1774,
  },
  {
    id: 'k02',
    name: 'Revisão de consignado – Meta',
    code: 'consignado-meta-01',
    platform: 'meta',
    objective: 'leads',
    status: 'active',
    startAt: '2026-11-03',
    endAt: '2026-12-20',
    budget: { cents: 10000, period: 'daily' },
    leads: 84,
    contracts: 9,
    conversion: 0.1071,
  },
  {
    id: 'k03',
    name: 'Inventário no Google',
    code: 'inventario-google-01',
    platform: 'google_ads',
    objective: 'leads',
    status: 'draft',
    startAt: '2026-12-01',
    endAt: null,
    budget: null,
    leads: 0,
    contracts: 0,
  },
  {
    id: 'k04',
    name: 'Pensão alimentícia – vídeos curtos',
    code: 'pensao-tiktok-01',
    platform: 'tiktok',
    objective: 'awareness',
    status: 'paused',
    startAt: '2026-09-14',
    endAt: '2026-11-30',
    budget: { cents: 120000, period: 'lifetime' },
    leads: 27,
    contracts: 2,
    conversion: 0.0741,
  },
  {
    id: 'k05',
    name: 'Direitos do trabalhador demitido',
    code: 'trabalhista-meta-01',
    platform: 'meta',
    objective: 'traffic',
    status: 'active',
    startAt: '2026-10-20',
    endAt: '2026-12-31',
    budget: { cents: 5000, period: 'daily' },
    leads: 41,
    contracts: 6,
    conversion: 0.1463,
  },
  {
    id: 'k06',
    name: 'Aposentadoria negada no INSS',
    code: 'inss-google-01',
    platform: 'google_ads',
    objective: 'leads',
    status: 'ended',
    startAt: '2026-06-01',
    endAt: '2026-08-31',
    budget: { cents: 450000, period: 'lifetime' },
    leads: 133,
    contracts: 24,
    conversion: 0.18,
  },
  {
    id: 'k07',
    name: 'Palestra no sindicato',
    code: 'palestra-sindicato-01',
    platform: 'other',
    objective: 'engagement',
    status: 'ended',
    startAt: '2026-08-12',
    endAt: '2026-08-12',
    budget: null,
    leads: 18,
    contracts: 5,
    conversion: 0.2778,
  },
  {
    id: 'k08',
    name: 'Usucapião – remarketing',
    code: 'usucapiao-meta-01',
    platform: 'meta',
    objective: 'traffic',
    status: 'archived',
    startAt: '2026-02-02',
    endAt: '2026-03-31',
    budget: { cents: 80000, period: 'lifetime' },
    leads: 9,
    contracts: 0,
    conversion: 0,
  },
  {
    id: 'k09',
    name: 'Consulta online',
    code: 'consulta-online-01',
    platform: 'google_ads',
    objective: 'sales',
    status: 'paused',
    startAt: '2026-07-15',
    endAt: null,
    budget: { cents: 3500, period: 'daily' },
    leads: 22,
    contracts: 7,
    conversion: 0.3182,
  },
  {
    id: 'k10',
    name: 'App de acompanhamento do processo',
    code: 'app-meta-01',
    platform: 'meta',
    objective: 'app_promotion',
    status: 'draft',
    startAt: '2027-01-11',
    endAt: '2027-02-28',
    budget: { cents: 60000, period: 'lifetime' },
    leads: 0,
    contracts: 0,
  },
  {
    id: 'k11',
    name: 'Rádio comunitária – família',
    code: 'radio-familia-01',
    platform: 'other',
    objective: 'awareness',
    status: 'archived',
    startAt: '2025-11-03',
    endAt: '2025-12-19',
    budget: { cents: 150000, period: 'lifetime' },
    leads: 12,
    contracts: 1,
    conversion: 0.0833,
  },
  {
    id: 'k12',
    name: 'Guarda compartilhada no Google',
    code: 'guarda-google-01',
    platform: 'google_ads',
    objective: 'leads',
    status: 'active',
    startAt: '2026-11-09',
    endAt: null,
    budget: { cents: 4500, period: 'daily' },
    leads: 13,
    contracts: 2,
    conversion: 0.1538,
  },
]
