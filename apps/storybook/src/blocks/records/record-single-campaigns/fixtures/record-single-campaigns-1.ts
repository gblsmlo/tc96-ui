import type { RecordSingleCampaigns1Props } from '@tc96/blocks/records/record-single-campaigns/record-single-campaigns-1'
import { bruno, marina } from '../../shared/record-single/record-single-data.ts'
import { leadFormChoices } from '../../record-dialog-campaigns/fixtures/record-dialog-campaigns.ts'

export const campaignActivitySeenAt = '2026-11-18T10:00:00.000Z'

export const campaignActivities: NonNullable<
  RecordSingleCampaigns1Props['activities']
> = [
  {
    actor: bruno,
    at: '2026-11-18T12:30:00.000Z',
    body: 'O vídeo do Seu Antônio está trazendo lead mais barato que a foto.',
    id: 'video',
    kind: 'comment',
  },
  {
    actor: marina,
    at: '2026-11-12T14:00:00.000Z',
    id: 'budget',
    kind: 'action',
    subject: 'Orçamento',
    verb: 'alterou',
  },
  {
    actor: bruno,
    at: '2026-11-03T13:20:00.000Z',
    id: 'started',
    kind: 'action',
    object: 'Ativa',
    subject: 'Status',
    verb: 'alterou',
  },
  {
    actor: bruno,
    at: '2026-10-28T12:00:00.000Z',
    id: 'created',
    kind: 'action',
    verb: 'criou a campanha',
  },
]

const active = { label: 'Ativo', status: 'run' } as const
const paused = { label: 'Pausado', status: 'default' } as const
const draft = { label: 'Rascunho', status: 'plan' } as const
const ended = { label: 'Encerrado', status: 'success' } as const

export const campaign = {
  adSets: [
    {
      badge: active,
      id: 'set-1',
      name: 'Aposentados 60+ · Salvador',
      text: 'Desde 3 de nov.',
    },
    {
      badge: paused,
      id: 'set-2',
      name: 'Servidores públicos · Bahia',
      text: '3 – 14 de nov.',
    },
  ],
  description:
    'Leva quem tem desconto de cartão consignado no benefício para a avaliação gratuita do contrato.',
  groupOptions: { destination: { destinationFormId: leadFormChoices } },
  groups: {
    ads: [
      {
        badge: active,
        id: 'ad-1',
        section: 'set-1',
        title: 'Vídeo – Seu Antônio conta o caso',
      },
      {
        badge: active,
        id: 'ad-2',
        section: 'set-1',
        title: 'Carrossel – 3 sinais no extrato do INSS',
      },
      {
        badge: ended,
        id: 'ad-3',
        section: 'set-1',
        title: 'Foto – Escritório',
      },
      {
        badge: paused,
        id: 'ad-4',
        section: 'set-2',
        title: 'Vídeo – Contracheque do servidor',
      },
      {
        badge: draft,
        id: 'ad-5',
        section: 'set-2',
        title: 'Imagem – Quanto você já pagou?',
      },
    ],
    budget: { budgetCents: 10_000, budgetPeriod: 'daily' },
    destination: { destinationFormId: 'form-1', destinationKind: 'lead_form' },
    details: { code: 'consignado-meta-01', providerId: '120214589963310275' },
    forms: [
      {
        badge: active,
        id: 'form-1',
        text: 'Formulário nativo da plataforma',
        title: 'Avaliação de consignado',
      },
      {
        badge: active,
        id: 'form-2',
        text: 'Site externo',
        title: 'Fale com um advogado',
      },
    ],
    metrics: {
      contracts: { value: 9 },
      conversion: { value: '10,7%' },
      costPerContract: { value: 'R$ 172,22' },
      costPerLead: { value: 'R$ 18,45' },
      leads: { value: 84 },
      spend: { value: 'R$ 1.550,00' },
    },
    record: {
      createdAt: '2026-10-28T12:00:00.000Z',
      createdBy: 'Bruno Lima',
      updatedAt: '2026-11-18T12:30:00.000Z',
    },
  },
  properties: {
    endAt: '2026-12-20',
    objective: 'leads',
    platform: 'meta',
    startAt: '2026-11-03',
    status: 'active',
  },
  title: 'Revisão de consignado – Meta',
} satisfies RecordSingleCampaigns1Props

/** A draft with no ad set, no form and no number yet. */
export const campaignWithoutLevels = {
  adSets: [],
  groups: {
    ads: [],
    budget: { budgetPeriod: null },
    destination: {
      destinationKind: 'landing_page',
      destinationUrl: 'https://exemplo.com.br/inventario',
    },
    details: { code: 'inventario-google-01', providerId: null },
    forms: [],
    metrics: {},
    record: {
      createdAt: '2026-11-17T12:00:00.000Z',
      createdBy: 'Marina Costa',
    },
  },
  properties: {
    endAt: null,
    objective: 'leads',
    platform: 'google_ads',
    startAt: '2026-12-01',
    status: 'draft',
  },
  title: 'Inventário no Google',
} satisfies RecordSingleCampaigns1Props
