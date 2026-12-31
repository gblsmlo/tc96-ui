import { finance2Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'

const chargeStatuses = [
  'active',
  'paid',
  'canceled',
  'amount_mismatch',
  'paid_after_cancel',
] as const

type ChargeStatus = (typeof chargeStatuses)[number]

interface Receivable {
  amountCents: number
  canContact: boolean
  canEditStatus: boolean
  canIssueCharge: boolean
  canReissueCharge: boolean
  charge: ChargeStatus | null
  chargeFailedOn: string | null
  /** `days` is negative when the installment is late. */
  due: { days: number; label: string; tone: 'danger' | 'neutral' | 'warning' }
  id: string
  installment: { count: number; number: number } | null
  lastContact: string
  service: string
  title: string
}

export const receivablesCollection = defineCollection({
  key: 'finance-receivables',
  record: { type: collectionType<Receivable>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'service', size: 240, hideable: true, icon: 'service' },
    { id: 'installment', size: 120, hideable: true, icon: 'installment' },
    { id: 'due', sort: 'due', size: 160, hideable: true, icon: 'due' },
    { id: 'lastContact', size: 150, hideable: true, icon: 'lastContact' },
    {
      id: 'charge',
      size: 260,
      hideable: true,
      icon: 'charge',
      loading: 'badge',
    },
    { id: 'amount', sort: 'amount', size: 140, hideable: true, icon: 'amount' },
  ],
  sorts: ['due', 'amount'],
  filters: {
    stage: { options: chargeStatuses, multiple: true, icon: 'status' },
  },
  groupings: { stage: { field: 'charge', options: chargeStatuses } },
  actions: {
    contact: {
      on: 'selection',
      icon: 'lastContact',
      when: { canContact: true },
    },
    collected: { on: 'selection', icon: 'collected' },
    issueCharge: {
      on: 'selection',
      icon: 'charge',
      when: { canIssueCharge: true },
    },
    reissueCharge: {
      on: 'selection',
      icon: 'reissue',
      when: { canReissueCharge: true },
    },
    exportSelected: { on: 'selection', icon: 'export' },
  },
  edits: ['charge'],
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: finance2Texts.labels,
  texts: finance2Texts.texts,
})

export const receivablesRules = {
  definition: receivablesCollection,
  fields: { amount: 'amountCents', due: ({ due }) => due.days },
} satisfies CollectionRules<Receivable>

const issued = {
  canIssueCharge: false,
  canReissueCharge: true,
  charge: 'active',
  chargeFailedOn: null,
} as const

/** What each action of the selection leaves on the receivables it runs on. */
export const receivableEffects: Readonly<Record<string, Partial<Receivable>>> =
  {
    collected: {
      canIssueCharge: false,
      canReissueCharge: false,
      charge: 'paid',
    },
    contact: { lastContact: 'Hoje' },
    issueCharge: issued,
    reissueCharge: issued,
  }

const chargeAppearance = defineStatusAppearance<ChargeStatus>({
  active: 'active',
  amount_mismatch: 'blocked',
  canceled: 'canceled',
  paid: 'paid',
  paid_after_cancel: 'blocked',
})

const chargeOption = (value: ChargeStatus) => ({
  ...chargeAppearance[value],
  label: finance2Texts.labels.options.stage[value],
  value,
})

const offeredCharges = [
  chargeOption('active'),
  chargeOption('paid'),
  chargeOption('canceled'),
]

/** What a charge can become: the two divergences come from the bank, so only a charge that has one lists it. */
export const chargeOptions = {
  active: offeredCharges,
  amount_mismatch: [...offeredCharges, chargeOption('amount_mismatch')],
  canceled: offeredCharges,
  paid: offeredCharges,
  paid_after_cancel: [...offeredCharges, chargeOption('paid_after_cancel')],
}

const receivable = (
  fields: Partial<Receivable> &
    Pick<
      Receivable,
      'amountCents' | 'due' | 'id' | 'lastContact' | 'service' | 'title'
    >,
): Receivable => ({
  canContact: true,
  canEditStatus: false,
  canIssueCharge: false,
  canReissueCharge: false,
  charge: null,
  chargeFailedOn: null,
  installment: null,
  ...fields,
})

export const receivables: readonly Receivable[] = [
  receivable({
    amountCents: 450_000,
    canEditStatus: true,
    canReissueCharge: true,
    charge: 'active',
    due: { days: -20, label: '20 dias em atraso', tone: 'danger' },
    id: 'parcela-101',
    installment: { count: 12, number: 3 },
    lastContact: '18/11/2026',
    service: 'Honorários contratuais',
    title: 'Moinho Santa Clara Ltda.',
  }),
  receivable({
    amountCents: 250_000,
    canEditStatus: true,
    canIssueCharge: true,
    due: { days: 15, label: 'Vence em 15 dias', tone: 'neutral' },
    id: 'parcela-114',
    installment: { count: 6, number: 1 },
    lastContact: 'Nunca cobrado',
    service: 'Honorários contratuais',
    title: 'Clínica Vida Plena',
  }),
  receivable({
    amountCents: 38_000,
    canContact: false,
    canReissueCharge: true,
    chargeFailedOn: '2026-11-19',
    due: { days: -12, label: '12 dias em atraso', tone: 'danger' },
    id: 'parcela-106',
    lastContact: 'Nunca cobrado',
    service: 'Reembolso de diligência',
    title: 'TransVale Logística S.A.',
  }),
  receivable({
    amountCents: 180_000,
    canEditStatus: true,
    charge: 'amount_mismatch',
    due: { days: 0, label: 'Vence hoje', tone: 'warning' },
    id: 'parcela-112',
    installment: { count: 3, number: 2 },
    lastContact: '20/11/2026',
    service: 'Parecer tributário',
    title: 'Orion Tecnologia Ltda.',
  }),
  receivable({
    amountCents: 75_000,
    charge: 'paid',
    due: { days: 3, label: 'Vence em 3 dias', tone: 'neutral' },
    id: 'parcela-115',
    installment: { count: 12, number: 11 },
    lastContact: '01/11/2026',
    service: 'Honorários mensais',
    title: 'Padaria Pão Dourado',
  }),
  receivable({
    amountCents: 210_000,
    canReissueCharge: true,
    charge: 'canceled',
    due: { days: -30, label: '30 dias em atraso', tone: 'danger' },
    id: 'parcela-116',
    installment: { count: 10, number: 4 },
    lastContact: '05/11/2026',
    service: 'Acordo extrajudicial',
    title: 'Construtora Horizonte',
  }),
  receivable({
    amountCents: 330_000,
    charge: 'paid_after_cancel',
    due: { days: -5, label: '5 dias em atraso', tone: 'danger' },
    id: 'parcela-117',
    installment: { count: 2, number: 1 },
    lastContact: '21/11/2026',
    service: 'Honorários iniciais',
    title: 'Helena Prado',
  }),
  receivable({
    amountCents: 145_000,
    canIssueCharge: true,
    due: { days: 0, label: 'Vence hoje', tone: 'warning' },
    id: 'parcela-118',
    installment: { count: 12, number: 8 },
    lastContact: '25/10/2026',
    service: 'Honorários mensais',
    title: 'Escola Pequeno Saber',
  }),
  receivable({
    amountCents: 88_000,
    charge: 'active',
    due: { days: 2, label: 'Vence em 2 dias', tone: 'warning' },
    id: 'parcela-119',
    installment: { count: 12, number: 2 },
    lastContact: '24/11/2026',
    service: 'Honorários mensais',
    title: 'Farmácia Bem Viver',
  }),
]
