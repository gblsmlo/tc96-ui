import type { RecordSingleCampaigns1Props } from '@tc96/blocks/records/record-single'
import {
  bruno,
  marina,
  recordGroupOptions,
} from '../../shared/record-single/record-single-data.ts'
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

const active = {
  actions: ['edit', 'duplicate', 'pause', 'archive'],
  badge: { label: 'Ativo', status: 'run' },
} as const
const paused = {
  actions: ['edit', 'duplicate', 'activate', 'archive'],
  badge: { label: 'Pausado', status: 'default' },
} as const
const draft = {
  actions: ['edit', 'duplicate', 'activate', 'archive'],
  badge: { label: 'Rascunho', status: 'plan' },
} as const
const ended = {
  actions: ['duplicate', 'archive'],
  badge: { label: 'Encerrado', status: 'success' },
} as const
const activeForm = { ...active, actions: ['edit', 'archive'] } as const

export const campaign = {
  description:
    'Leva quem tem desconto de cartão consignado no benefício para a avaliação gratuita do contrato.',
  groupOptions: {
    ...recordGroupOptions,
    destination: { destinationFormId: leadFormChoices },
  },
  groups: {
    budget: { budgetCents: 10_000, budgetPeriod: 'daily' },
    destination: { destinationFormId: 'form-1', destinationKind: 'lead_form' },
    details: { code: 'consignado-meta-01', providerId: '120214589963310275' },
    record: {
      createdAt: '2026-10-28T12:00:00.000Z',
      createdBy: 'bruno',
      updatedAt: '2026-11-18T12:30:00.000Z',
    },
    structure: [
      {
        ...active,
        id: 'set-1',
        items: [
          {
            ...active,
            id: 'ad-1',
            title: 'Vídeo – Seu Antônio conta o caso',
          },
          {
            ...active,
            id: 'ad-2',
            title: 'Carrossel – 3 sinais no extrato do INSS',
          },
          { ...ended, id: 'ad-3', title: 'Foto – Escritório' },
        ],
        text: 'Desde 3 de nov.',
        title: 'Aposentados 60+ · Salvador',
      },
      {
        ...paused,
        id: 'set-2',
        items: [
          {
            ...paused,
            id: 'ad-4',
            title: 'Vídeo – Contracheque do servidor',
          },
          {
            ...draft,
            id: 'ad-5',
            title: 'Imagem – Quanto você já pagou?',
          },
        ],
        text: '3 – 14 de nov.',
        title: 'Servidores públicos · Bahia',
      },
      {
        ...activeForm,
        icon: 'form',
        id: 'form-1',
        text: 'Formulário nativo',
        title: 'Avaliação de consignado',
      },
      {
        ...activeForm,
        icon: 'form',
        id: 'form-2',
        text: 'Formulário externo',
        title: 'Fale com um advogado',
      },
    ],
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

/** A draft with no ad set and no form yet. */
export const campaignWithoutLevels = {
  groupOptions: recordGroupOptions,
  groups: {
    budget: { budgetPeriod: null },
    destination: {
      destinationKind: 'landing_page',
      destinationUrl: 'https://exemplo.com.br/inventario',
    },
    details: { code: 'inventario-google-01', providerId: null },
    record: {
      createdAt: '2026-11-17T12:00:00.000Z',
      createdBy: 'marina',
    },
    structure: [],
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
