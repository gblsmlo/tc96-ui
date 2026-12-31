import { HouseIcon } from '@phosphor-icons/react'
import { finance9Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import {
  defineStatusAppearance,
  propertyIcons,
} from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'
import { housePeople } from './people.ts'

interface CardPurchase {
  /** What this invoice charges: one installment of a purchase paid in parts. */
  amountCents: number
  buyerId: 'helena' | 'lia' | 'rafael'
  canDispute: boolean
  canOpen: boolean
  canShare: boolean
  categoryId: string | null
  day: string
  disputed?: boolean
  id: string
  installment?: { count: number; number: number }
  invoiceId: string
  /** Shared with the house, or private to who bought. */
  scope: 'house' | 'private'
  title: string
}

export const purchasesCollection = defineCollection({
  key: 'finance-card-invoice',
  record: {
    type: collectionType<CardPurchase>(),
    key: 'id',
    label: 'title',
    openWhen: { canOpen: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'day', sort: 'day', size: 120, hideable: true, icon: 'date' },
    { id: 'title', size: 300, loading: 'title' },
    { id: 'category', size: 190, hideable: true, icon: 'category' },
    { id: 'installment', size: 130, hideable: true, icon: 'installment' },
    {
      id: 'buyer',
      size: 190,
      hideable: true,
      icon: 'person',
      loading: 'avatar',
    },
    { id: 'scope', size: 160, hideable: true, icon: 'scope' },
    { id: 'amount', sort: 'amount', size: 150, icon: 'amount' },
  ],
  sorts: ['day', 'amount'],
  filters: {
    category: { options: 'categories', icon: 'category' },
    buyer: { options: 'buyers', icon: 'person' },
    scope: { options: ['house', 'private'], icon: 'scope' },
  },
  actions: {
    dispute: { on: 'row', icon: 'flag', when: { canDispute: true } },
  },
  edits: ['categoryId', 'scope'],
  events: {
    export: collectionType<null>(),
    invoice: collectionType<string>(),
    pay: collectionType<string>(),
  },
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'day', direction: 'desc' } },
  labels: finance9Texts.labels,
  texts: finance9Texts.texts,
})

export const purchasesRules = {
  definition: purchasesCollection,
  fields: {
    amount: 'amountCents',
    buyer: 'buyerId',
    category: 'categoryId',
  },
} satisfies CollectionRules<CardPurchase>

const purchaseCategories = [
  { id: 'mercado', label: 'Mercado' },
  { id: 'restaurantes', label: 'Restaurantes' },
  { id: 'transporte', label: 'Transporte' },
  { id: 'saude', label: 'Saúde' },
  { id: 'educacao', label: 'Educação' },
  { id: 'casa', label: 'Casa' },
  { id: 'lazer', label: 'Lazer' },
  { id: 'assinaturas', label: 'Assinaturas' },
  { id: 'vestuario', label: 'Vestuário' },
]

export const purchaseCatalogs = {
  buyers: housePeople,
  categories: purchaseCategories,
}

export const purchaseCategoryOptions = purchaseCategories.map(
  ({ id, label }) => ({ label, value: id }),
)

const { house, private: onlyBuyer } = finance9Texts.labels.options.scope

export const purchaseScopeOptions = [
  { icon: HouseIcon, label: house, value: 'house' },
  { icon: propertyIcons.private, label: onlyBuyer, value: 'private' },
]

type CardInvoiceState = 'future' | 'open' | 'paid' | 'partial'

export const invoiceAppearance = defineStatusAppearance<CardInvoiceState>({
  future: 'backlog',
  open: 'open',
  paid: 'paid',
  partial: 'in-progress',
})

export interface CardInvoice {
  canPay: boolean
  dueOn: string
  id: string
  /** The first day of its month. */
  month: string
  state: CardInvoiceState
  totalCents: number
}

export const cardInvoices: readonly CardInvoice[] = [
  {
    canPay: false,
    dueOn: '2026-10-30',
    id: '2026-10',
    month: '2026-10-01',
    state: 'paid',
    totalCents: 169_090,
  },
  {
    canPay: false,
    dueOn: '2026-11-30',
    id: '2026-11',
    month: '2026-11-01',
    state: 'paid',
    totalCents: 170_350,
  },
  {
    canPay: true,
    dueOn: '2026-12-30',
    id: '2026-12',
    month: '2026-12-01',
    state: 'partial',
    totalCents: 412_683,
  },
  {
    canPay: true,
    dueOn: '2027-02-01',
    id: '2027-01',
    month: '2027-01-01',
    state: 'open',
    totalCents: 245_978,
  },
  {
    canPay: false,
    dueOn: '2027-03-01',
    id: '2027-02',
    month: '2027-02-01',
    state: 'future',
    totalCents: 49_900,
  },
  {
    canPay: false,
    dueOn: '2027-03-30',
    id: '2027-03',
    month: '2027-03-01',
    state: 'future',
    totalCents: 49_900,
  },
]

type PurchaseLine = readonly [
  day: string,
  title: string,
  categoryId: string | null,
  buyerId: CardPurchase['buyerId'],
  amountCents: number,
  more?: Partial<CardPurchase>,
]

const purchasesOf = (
  invoiceId: string,
  canDispute: boolean,
  lines: readonly PurchaseLine[],
) =>
  lines.map(
    ([day, title, categoryId, buyerId, amountCents, more]): CardPurchase => ({
      amountCents,
      buyerId,
      canDispute,
      canOpen: false,
      canShare: true,
      categoryId,
      day,
      id: `${invoiceId}-${day}`,
      invoiceId,
      scope: 'house',
      title,
      ...more,
    }),
  )

const installment = (number: number, count: number) => ({
  canDispute: false,
  installment: { count, number },
})

const phone = ['2026-01-25', 'Celular', 'casa', 'helena', 24_900] as const
const fridge = ['2026-05-30', 'Geladeira', 'casa', 'helena', 31_900] as const
const course = [
  '2026-06-25',
  'Curso de inglês',
  'educacao',
  'helena',
  18_000,
] as const

const onlyLia = { canShare: false, scope: 'private' } as const

export const cardPurchases: readonly CardPurchase[] = [
  ...purchasesOf('2026-10', false, [
    ['2026-09-28', 'Farmácia São Lucas', 'saude', 'rafael', 9_420],
    ['2026-10-05', 'Supermercado Dia a Dia', 'mercado', 'helena', 49_870],
    ['2026-10-10', 'Dentista da Lia', 'saude', 'helena', 35_000],
    [...phone, installment(9, 12)],
    [...fridge, installment(5, 10)],
    [...course, installment(4, 12)],
  ]),
  ...purchasesOf('2026-11', false, [
    [
      '2026-10-25',
      'Restaurante Sabor da Serra',
      'restaurantes',
      'rafael',
      16_240,
    ],
    ['2026-11-03', 'Supermercado Dia a Dia', 'mercado', 'helena', 57_310],
    ['2026-11-10', 'Posto Avenida', 'transporte', 'rafael', 22_000],
    [...phone, installment(10, 12)],
    [...fridge, installment(6, 10)],
    [...course, installment(5, 12)],
  ]),
  ...purchasesOf('2026-12', true, [
    ['2026-11-21', 'Supermercado Dia a Dia', 'mercado', 'helena', 48_732],
    ['2026-11-23', 'Farmácia São Lucas', 'saude', 'rafael', 12_490],
    ['2026-11-25', 'Posto Avenida', 'transporte', 'rafael', 23_000],
    ['2026-11-28', 'Pizzaria Bella Massa', 'restaurantes', 'helena', 14_680],
    ['2026-12-02', 'Livraria Página Um', 'educacao', 'lia', 8_990, onlyLia],
    ['2026-12-04', 'Supermercado Dia a Dia', 'mercado', 'rafael', 61_245],
    ['2026-12-05', 'Assinatura de filmes', 'assinaturas', 'helena', 5_590],
    [
      '2026-12-07',
      'Tênis de corrida',
      'vestuario',
      'rafael',
      39_990,
      { scope: 'private' },
    ],
    ['2026-12-09', 'Padaria do Bairro', 'mercado', 'helena', 4_870],
    [
      '2026-12-11',
      'Aplicativo de transporte',
      'transporte',
      'helena',
      3_640,
      { scope: 'private' },
    ],
    [
      '2026-12-12',
      'Loja Importados Online',
      null,
      'rafael',
      27_900,
      { canDispute: false, disputed: true },
    ],
    [
      '2026-12-14',
      'Presente de aniversário do Theo',
      'lazer',
      'helena',
      18_900,
    ],
    ['2026-12-16', 'Material escolar', 'educacao', 'helena', 46_376],
    [
      '2026-12-18',
      'Restaurante Sabor da Serra',
      'restaurantes',
      'rafael',
      21_480,
    ],
    [...phone, installment(11, 12)],
    [...fridge, installment(7, 10)],
    [...course, installment(6, 12)],
  ]),
  ...purchasesOf('2027-01', true, [
    ['2026-12-20', 'Supermercado Dia a Dia', 'mercado', 'helena', 53_918],
    ['2026-12-21', 'Empório da Ceia', 'mercado', 'rafael', 38_450],
    ['2026-12-22', 'Brinquedos do Theo', 'lazer', 'helena', 24_990],
    ['2026-12-23', 'Presente da Lia', null, 'rafael', 19_900],
    [
      '2026-12-24',
      'Farmácia São Lucas',
      'saude',
      'helena',
      6_730,
      { scope: 'private' },
    ],
    ['2026-12-26', 'Posto Avenida', 'transporte', 'rafael', 25_000],
    [
      '2026-12-27',
      'Assinatura de música',
      'assinaturas',
      'lia',
      2_190,
      onlyLia,
    ],
    [...phone, installment(12, 12)],
    [...fridge, installment(8, 10)],
    [...course, installment(7, 12)],
  ]),
  ...purchasesOf('2027-02', false, [
    [...fridge, installment(9, 10)],
    [...course, installment(8, 12)],
  ]),
  ...purchasesOf('2027-03', false, [
    [...fridge, installment(10, 10)],
    [...course, installment(9, 12)],
  ]),
]
