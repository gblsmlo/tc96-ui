import { flow1Texts } from '@tc96/locales/pt-BR/blocks/data/flow'
import {
  collectionType,
  defineCollection,
  type StatusType,
} from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

const requestStatuses = [
  'not-sent',
  'no-answer',
  'refused',
  'format-changed',
  'done',
] as const

type RequestStatus = (typeof requestStatuses)[number]

interface FlowRequestRecord {
  answer: string
  attempts: number
  duration: string | null
  durationMs: number | null
  id: string
  name: string
  openable?: boolean
  resendable: boolean
  sentAt: string
  service: string
  status: RequestStatus
  subject: string
}

export const flowCollection = defineCollection({
  key: 'flow',
  record: {
    type: collectionType<FlowRequestRecord>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  views: { all: true, items: ['problem'] },
  columns: [
    { id: 'request', size: 210, loading: 'title' },
    { id: 'status', size: 165, loading: 'badge' },
    { id: 'service', sort: 'service', size: 135, loading: 'text' },
    { id: 'answer', size: 290, grow: true, loading: 'text' },
    {
      id: 'attempts',
      size: 110,
      align: 'end',
      hideable: true,
      loading: 'text',
    },
    {
      id: 'duration',
      sort: 'duration',
      size: 110,
      align: 'end',
      hideable: true,
      loading: 'text',
    },
    { id: 'sent', sort: 'sent', size: 150, hideable: true, loading: 'text' },
  ],
  sorts: ['sent', 'service', 'duration'],
  filters: {
    status: { options: requestStatuses },
    service: { options: 'services' },
  },
  actions: {
    open: { on: 'selection', max: 1, when: { openable: true } },
    resend: { on: 'selection', when: { resendable: true } },
  },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  selection: true,
  defaults: { pageSize: 20, sort: { id: 'sent', direction: 'desc' } },
  labels: flow1Texts.labels,
  texts: flow1Texts.texts,
})

export const flowRules: CollectionRules<FlowRequestRecord> = {
  definition: flowCollection,
  fields: {
    duration: 'durationMs',
    sent: ({ sentAt }) => Date.parse(sentAt),
  },
  inView: ({ status }) => status !== 'done',
}

export const requestTones: Record<RequestStatus, StatusType> = {
  done: 'success',
  'format-changed': 'warning',
  'no-answer': 'error',
  'not-sent': 'plan',
  refused: 'error',
}

export const serviceCatalogs = {
  services: [
    { id: 'data-juri', label: 'Data Juri' },
    { id: 'djen', label: 'DJEN' },
    { id: 'asaas', label: 'Asaas' },
    { id: 'google-agenda', label: 'Google Agenda' },
  ],
}

export const flowRequests: readonly FlowRequestRecord[] = [
  {
    answer: '200, valorCausa veio como texto',
    attempts: 1,
    duration: '840 ms',
    durationMs: 840,
    id: 'req-01',
    name: 'Criar processo',
    openable: true,
    resendable: false,
    sentAt: '2026-12-30T17:32:08Z',
    service: 'data-juri',
    status: 'format-changed',
    subject: 'Marina Silva',
  },
  {
    answer: 'Nada em 30 s',
    attempts: 3,
    duration: '30 s',
    durationMs: 30_000,
    id: 'req-02',
    name: 'Criar tarefa',
    openable: true,
    resendable: true,
    sentAt: '2026-12-30T17:20:11Z',
    service: 'data-juri',
    status: 'no-answer',
    subject: 'Réplica de João Prado',
  },
  {
    answer: '200',
    attempts: 1,
    duration: '410 ms',
    durationMs: 410,
    id: 'req-03',
    name: 'Criar cobrança',
    openable: true,
    resendable: false,
    sentAt: '2026-12-30T17:12:40Z',
    service: 'asaas',
    status: 'done',
    subject: 'Honorários de Ana Costa',
  },
  {
    answer: '422, CPF inválido',
    attempts: 1,
    duration: '210 ms',
    durationMs: 210,
    id: 'req-04',
    name: 'Atualizar cliente',
    openable: true,
    resendable: false,
    sentAt: '2026-12-30T16:58:40Z',
    service: 'data-juri',
    status: 'refused',
    subject: 'João Prado',
  },
  {
    answer: 'Falta o número do processo',
    attempts: 0,
    duration: null,
    durationMs: null,
    id: 'req-05',
    name: 'Criar processo',
    openable: true,
    resendable: false,
    sentAt: '2026-12-30T16:40:00Z',
    service: 'data-juri',
    status: 'not-sent',
    subject: 'Ana Costa',
  },
  {
    answer: '200',
    attempts: 1,
    duration: '1,2 s',
    durationMs: 1200,
    id: 'req-06',
    name: 'Buscar publicações',
    openable: true,
    resendable: false,
    sentAt: '2026-12-30T16:00:03Z',
    service: 'djen',
    status: 'done',
    subject: 'OAB 123456/SP',
  },
  {
    answer: '401, acesso expirado',
    attempts: 2,
    duration: '180 ms',
    durationMs: 180,
    id: 'req-07',
    name: 'Criar evento',
    openable: true,
    resendable: true,
    sentAt: '2026-12-30T14:45:22Z',
    service: 'google-agenda',
    status: 'refused',
    subject: 'Audiência de Marina Silva',
  },
  {
    answer: '200',
    attempts: 2,
    duration: '320 ms',
    durationMs: 320,
    id: 'req-08',
    name: 'Buscar andamentos',
    openable: true,
    resendable: false,
    sentAt: '2026-12-30T14:05:02Z',
    service: 'data-juri',
    status: 'done',
    subject: 'Marina Silva',
  },
  {
    answer: '200',
    attempts: 1,
    duration: '390 ms',
    durationMs: 390,
    id: 'req-09',
    name: 'Consultar pagamento',
    openable: true,
    resendable: false,
    sentAt: '2026-12-29T20:18:55Z',
    service: 'asaas',
    status: 'done',
    subject: 'Honorários de João Prado',
  },
]
