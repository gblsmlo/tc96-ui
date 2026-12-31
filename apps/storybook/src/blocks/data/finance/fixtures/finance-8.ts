import { finance8Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'
import { housePeople } from './people.ts'

const invoiceStates = [
  'future',
  'open',
  'closed',
  'partial',
  'paid',
  'overdue',
] as const

interface CreditCard {
  archived: boolean
  /** What is left of the limit. */
  availableCents: number
  brand: string
  canArchive: boolean
  canEdit: boolean
  canPay: boolean
  closesOn: string
  dueOn: string
  holderId: string
  id: string
  invoiceCents: number
  invoiceState: (typeof invoiceStates)[number]
  lastFour: string
  limitCents: number
  title: string
  /** How close the use is to the limit. */
  usage: 'near' | 'ok' | 'over'
  usedCents: number
}

export const cardsCollection = defineCollection({
  key: 'finance-credit-cards',
  record: { type: collectionType<CreditCard>(), key: 'id', label: 'title' },
  layouts: {
    gallery: {
      columns: 4,
      loading: {
        action: true,
        density: 'compact',
        descriptionLines: 4,
        eyebrow: false,
        footerSeparator: false,
      },
    },
    datatable: true,
  },
  columns: [
    { id: 'title', sort: 'title', size: 280, loading: 'title' },
    {
      id: 'holder',
      size: 190,
      hideable: true,
      icon: 'person',
      loading: 'avatar',
    },
    { id: 'usage', sort: 'usage', size: 340, hideable: true, icon: 'limit' },
    {
      id: 'available',
      sort: 'available',
      size: 150,
      hideable: true,
      icon: 'amount',
    },
    { id: 'invoice', size: 150, hideable: true, icon: 'charge' },
    {
      id: 'invoiceState',
      size: 170,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
    { id: 'closes', size: 140, hideable: true, icon: 'date' },
    { id: 'due', sort: 'due', size: 140, hideable: true, icon: 'due' },
  ],
  sorts: ['title', 'usage', 'available', 'due'],
  filters: {
    holder: { options: 'holders', icon: 'person' },
    invoiceState: { options: invoiceStates, multiple: true, icon: 'status' },
    archived: { options: ['include', 'only'], icon: 'archived' },
  },
  actions: {
    pay: { on: 'row', icon: 'settle', when: { canPay: true } },
    edit: { on: 'row', icon: 'edit', when: { canEdit: true } },
    archive: {
      on: 'row',
      icon: 'archive',
      when: { archived: false, canArchive: true },
    },
    unarchive: {
      on: 'row',
      icon: 'unarchive',
      when: { archived: true, canArchive: true },
    },
  },
  create: {},
  pagination: true,
  pageSizes: [12, 24, 48],
  savePreference: true,
  defaults: { pageSize: 12, sort: { id: 'title', direction: 'asc' } },
  labels: finance8Texts.labels,
  texts: finance8Texts.texts,
})

export const cardsRules = {
  definition: cardsCollection,
  fields: {
    available: 'availableCents',
    due: 'dueOn',
    holder: 'holderId',
    usage: ({ limitCents, usedCents }) => usedCents / limitCents,
  },
} satisfies CollectionRules<CreditCard>

export const cardCatalogs = { holders: housePeople }

const cardInvoiceAppearance = defineStatusAppearance<
  (typeof invoiceStates)[number]
>({
  closed: 'in-review',
  future: 'backlog',
  open: 'open',
  overdue: 'overdue',
  paid: 'paid',
  partial: 'in-progress',
})

export const cardInvoiceOptions = invoiceStates.map((value) => ({
  ...cardInvoiceAppearance[value],
  label: finance8Texts.labels.options.invoiceState[value],
  value,
}))

/** A card after its invoice is paid: the limit the invoice took is free again. */
export function paidCard(card: CreditCard): CreditCard {
  return {
    ...card,
    availableCents: card.limitCents - card.usedCents + card.invoiceCents,
    canPay: false,
    invoiceState: 'paid',
    usage: 'ok',
    usedCents: card.usedCents - card.invoiceCents,
  }
}

const card = (
  fields: Omit<CreditCard, 'archived' | 'canArchive' | 'canEdit'> &
    Partial<CreditCard>,
): CreditCard => ({
  archived: false,
  canArchive: true,
  canEdit: true,
  ...fields,
})

export const creditCards: readonly CreditCard[] = [
  card({
    availableCents: 787_539,
    brand: 'Mastercard',
    canPay: true,
    closesOn: '2026-12-20',
    dueOn: '2026-12-30',
    holderId: 'helena',
    id: 'house',
    invoiceCents: 412_683,
    invoiceState: 'partial',
    lastFour: '4021',
    limitCents: 1_500_000,
    title: 'Cartão da casa',
    usage: 'ok',
    usedCents: 712_461,
  }),
  card({
    availableCents: 108_800,
    brand: 'Visa',
    canPay: true,
    closesOn: '2026-12-22',
    dueOn: '2027-01-04',
    holderId: 'rafael',
    id: 'rafael',
    invoiceCents: 312_055,
    invoiceState: 'closed',
    lastFour: '7733',
    limitCents: 800_000,
    title: 'Cartão do Rafael',
    usage: 'near',
    usedCents: 691_200,
  }),
  card({
    availableCents: 0,
    brand: 'Elo',
    canPay: true,
    closesOn: '2026-12-10',
    dueOn: '2026-12-21',
    holderId: 'helena',
    id: 'helena',
    invoiceCents: 198_000,
    invoiceState: 'overdue',
    lastFour: '1189',
    limitCents: 350_000,
    title: 'Cartão da Helena',
    usage: 'over',
    usedCents: 374_218,
  }),
  card({
    availableCents: 764_130,
    brand: 'Visa',
    canPay: true,
    closesOn: '2027-01-05',
    dueOn: '2027-01-12',
    holderId: 'rafael',
    id: 'travel',
    invoiceCents: 86_490,
    invoiceState: 'open',
    lastFour: '5540',
    limitCents: 1_000_000,
    title: 'Cartão de viagem',
    usage: 'ok',
    usedCents: 235_870,
  }),
  card({
    availableCents: 68_520,
    brand: 'Mastercard',
    canPay: false,
    closesOn: '2026-12-15',
    dueOn: '2026-12-22',
    holderId: 'lia',
    id: 'lia',
    invoiceCents: 23_790,
    invoiceState: 'paid',
    lastFour: '9902',
    limitCents: 80_000,
    title: 'Cartão adicional da Lia',
    usage: 'ok',
    usedCents: 11_480,
  }),
  card({
    archived: true,
    availableCents: 500_000,
    brand: 'Visa',
    canPay: false,
    closesOn: '2025-09-08',
    dueOn: '2025-09-15',
    holderId: 'rafael',
    id: 'old',
    invoiceCents: 0,
    invoiceState: 'paid',
    lastFour: '3310',
    limitCents: 500_000,
    title: 'Cartão antigo do Rafael',
    usage: 'ok',
    usedCents: 0,
  }),
]
