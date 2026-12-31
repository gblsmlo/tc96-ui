import { finance4Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'

const paymentStatuses = ['settled', 'pending', 'refunded', 'failed'] as const

const paymentMethods = ['pix', 'boleto', 'card'] as const

type PaymentStatus = (typeof paymentStatuses)[number]

interface Payment {
  amountCents: number
  canEditStatus: boolean
  client: string
  id: string
  lastFour?: string
  method: (typeof paymentMethods)[number]
  occurredAt: string
  status: PaymentStatus
  title: string
}

export const paymentsCollection = defineCollection({
  key: 'finance-payments',
  record: { type: collectionType<Payment>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'id', size: 120, loading: 'text' },
    { id: 'date', sort: 'date', size: 140, hideable: true, icon: 'date' },
    { id: 'title', size: 280, loading: 'title' },
    { id: 'client', sort: 'client', size: 220, hideable: true, icon: 'client' },
    {
      id: 'status',
      size: 150,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
    { id: 'method', size: 180, hideable: true, icon: 'method' },
    { id: 'amount', sort: 'amount', size: 150, hideable: true, icon: 'amount' },
  ],
  sorts: ['date', 'amount', 'client'],
  filters: {
    stage: { options: paymentStatuses, multiple: true, icon: 'status' },
    method: { options: paymentMethods, icon: 'method' },
  },
  groupings: { stage: { field: 'status', options: paymentStatuses } },
  actions: {
    refund: { on: 'selection', icon: 'refund' },
    flag: { on: 'selection', icon: 'flag' },
    exportSelected: { on: 'selection', icon: 'export' },
  },
  edits: ['status'],
  events: { export: collectionType<null>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: finance4Texts.labels,
  texts: finance4Texts.texts,
})

export const paymentsRules = {
  definition: paymentsCollection,
  fields: { amount: 'amountCents', date: 'occurredAt' },
} satisfies CollectionRules<Payment>

const paymentAppearance = defineStatusAppearance<PaymentStatus>({
  failed: 'failed',
  pending: 'pending',
  refunded: 'refunded',
  settled: 'paid',
})

const paymentOptionsOf = (values: readonly PaymentStatus[]) =>
  values.map((value) => ({
    ...paymentAppearance[value],
    label: finance4Texts.labels.options.stage[value],
    value,
  }))

/** What a payment can become: only one that failed lists the failure. */
export const paymentStatusOptions = {
  failed: paymentOptionsOf(paymentStatuses),
  other: paymentOptionsOf(['settled', 'pending', 'refunded']),
}

export const payments: readonly Payment[] = [
  {
    amountCents: 18_990,
    canEditStatus: true,
    client: 'Juliana Ferraz',
    id: 'txn-9001',
    method: 'pix',
    occurredAt: '2026-11-29T21:14:00.000Z',
    status: 'settled',
    title: 'Pedido #58213 · Loja Vila Verde',
  },
  {
    amountCents: 45_900,
    canEditStatus: false,
    client: 'Carlos Eduardo Nunes',
    id: 'txn-9002',
    lastFour: '5512',
    method: 'card',
    occurredAt: '2026-11-29T19:02:00.000Z',
    status: 'settled',
    title: 'Assinatura anual · Plano Pro',
  },
  {
    amountCents: 12_750,
    canEditStatus: true,
    client: 'Fernanda Rocha',
    id: 'txn-9003',
    lastFour: '0087',
    method: 'card',
    occurredAt: '2026-11-29T17:45:00.000Z',
    status: 'failed',
    title: 'Pedido #58207 · Plano Essencial',
  },
  {
    amountCents: 89_000,
    canEditStatus: true,
    client: 'Studio Arco Arquitetura',
    id: 'txn-9004',
    method: 'boleto',
    occurredAt: '2026-11-29T15:30:00.000Z',
    status: 'pending',
    title: 'Fatura de novembro · 12 licenças',
  },
  {
    amountCents: 6_490,
    canEditStatus: false,
    client: 'Bruno Sales',
    id: 'txn-9005',
    lastFour: '3349',
    method: 'card',
    occurredAt: '2026-11-28T22:51:00.000Z',
    status: 'refunded',
    title: 'Pedido #58166 · Plano Pro',
  },
  {
    amountCents: 31_200,
    canEditStatus: false,
    client: 'Patrícia Gomes',
    id: 'txn-9006',
    method: 'pix',
    occurredAt: '2026-11-28T20:10:00.000Z',
    status: 'settled',
    title: 'Pedido #58159 · Loja Vila Verde',
  },
  {
    amountCents: 152_000,
    canEditStatus: false,
    client: 'Clínica Sorriso Pleno',
    id: 'txn-9007',
    method: 'boleto',
    occurredAt: '2026-11-28T09:00:00.000Z',
    status: 'settled',
    title: 'Mensalidade · Plano Clínicas',
  },
  {
    amountCents: 9_990,
    canEditStatus: false,
    client: 'Leandro Pires',
    id: 'txn-9008',
    method: 'pix',
    occurredAt: '2026-11-27T18:36:00.000Z',
    status: 'pending',
    title: 'Pedido #58121 · Loja Vila Verde',
  },
  {
    amountCents: 27_400,
    canEditStatus: false,
    client: 'Aline Moura',
    id: 'txn-9009',
    lastFour: '7720',
    method: 'card',
    occurredAt: '2026-11-27T12:05:00.000Z',
    status: 'settled',
    title: 'Pedido #58110 · Plano Clínicas',
  },
]
