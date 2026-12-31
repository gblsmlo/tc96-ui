import { finance6Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

interface InstallmentPurchase {
  /** What each installment takes. */
  amountCents: number
  card: string
  count: number
  /** The month of the last installment. */
  endsOn: string
  id: string
  /** Installments already charged. */
  paid: number
  /** What is still owed. */
  remainingCents: number
  title: string
}

export const installmentsCollection = defineCollection({
  key: 'household-installments',
  record: {
    type: collectionType<InstallmentPurchase>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  columns: [
    { id: 'title', size: 280, loading: 'title' },
    { id: 'progress', size: 170, hideable: true, icon: 'installment' },
    { id: 'amount', sort: 'amount', size: 150, icon: 'amount' },
    {
      id: 'remaining',
      sort: 'remaining',
      size: 150,
      hideable: true,
      icon: 'amount',
    },
    { id: 'ends', sort: 'ends', size: 140, hideable: true, icon: 'date' },
  ],
  sorts: ['ends', 'amount', 'remaining'],
  filters: { card: { options: 'cards', icon: 'account' } },
  actions: { payOff: { on: 'row' }, markRefunded: { on: 'row' } },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'ends', direction: 'asc' } },
  labels: finance6Texts.labels,
  texts: finance6Texts.texts,
})

export const installmentsRules = {
  definition: installmentsCollection,
  fields: {
    amount: 'amountCents',
    ends: 'endsOn',
    remaining: 'remainingCents',
  },
} satisfies CollectionRules<InstallmentPurchase>

export const installmentCatalogs = {
  cards: [
    { id: 'Cartão final 4021', label: 'Cartão final 4021' },
    { id: 'Cartão final 7733', label: 'Cartão final 7733' },
  ],
}

/** What the installments take in each of the next months. */
export const installmentMonths = [
  { amountCents: 124_300, label: 'jan.' },
  { amountCents: 124_300, label: 'fev.' },
  { amountCents: 99_400, label: 'mar.' },
  { amountCents: 77_900, label: 'abr.' },
  { amountCents: 46_000, label: 'mai.' },
  { amountCents: 46_000, label: 'jun.' },
  { amountCents: 46_000, label: 'jul.' },
  { amountCents: 28_000, label: 'ago.' },
]

export const installmentPurchases: readonly InstallmentPurchase[] = [
  {
    amountCents: 24_900,
    card: 'Cartão final 4021',
    count: 12,
    endsOn: '2027-02-01',
    id: 'phone',
    paid: 10,
    remainingCents: 49_800,
    title: 'Celular',
  },
  {
    amountCents: 31_900,
    card: 'Cartão final 4021',
    count: 10,
    endsOn: '2027-04-01',
    id: 'fridge',
    paid: 6,
    remainingCents: 127_600,
    title: 'Geladeira',
  },
  {
    amountCents: 18_000,
    card: 'Cartão final 4021',
    count: 12,
    endsOn: '2027-07-01',
    id: 'course',
    paid: 5,
    remainingCents: 126_000,
    title: 'Curso de inglês',
  },
  {
    amountCents: 21_500,
    card: 'Cartão final 7733',
    count: 4,
    endsOn: '2027-03-01',
    id: 'tires',
    paid: 1,
    remainingCents: 64_500,
    title: 'Pneus',
  },
  {
    amountCents: 28_000,
    card: 'Cartão final 7733',
    count: 10,
    endsOn: '2027-08-01',
    id: 'sofa',
    paid: 2,
    remainingCents: 224_000,
    title: 'Sofá',
  },
]
