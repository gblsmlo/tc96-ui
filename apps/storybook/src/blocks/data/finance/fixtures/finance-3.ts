import { finance3Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

interface StatementLine {
  amountCents: number
  balanceCents: number
  canEdit: boolean
  /** Only a line with an entry behind it opens. */
  canOpen: boolean
  categoryId: string | null
  counterpartAccount?: { label: string; type: 'bank' | 'credit_card' | 'other' }
  day: string
  direction: 'in' | 'none' | 'out'
  id: string
  kind: 'opening' | 'reversal' | 'settlement' | 'transfer_out'
  reason?: string
  title: string
}

export const statementCollection = defineCollection({
  key: 'finance-statement',
  record: {
    type: collectionType<StatementLine>(),
    key: 'id',
    label: 'title',
    openWhen: { canOpen: true },
  },
  layouts: { datatable: true },
  views: { all: true, saved: true },
  columns: [
    { id: 'day', size: 120, hideable: true, icon: 'date' },
    { id: 'title', size: 320, loading: 'title' },
    { id: 'kind', size: 190, hideable: true, icon: 'type' },
    { id: 'counterpartAccount', size: 170, hideable: true, icon: 'account' },
    { id: 'category', size: 170, hideable: true, icon: 'category' },
    { id: 'reason', size: 200, hideable: true, icon: 'reason' },
    { id: 'amount', size: 150, hideable: true, icon: 'amount' },
    { id: 'balance', size: 220, hideable: true, icon: 'balance' },
  ],
  filters: {
    account: { options: 'accounts', icon: 'account' },
    period: { options: 'periods', icon: 'date' },
  },
  edits: ['categoryId'],
  events: { export: collectionType<null>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: {
    pageSize: 20,
    visibleColumns: ['day', 'title', 'kind', 'category', 'amount', 'balance'],
  },
  labels: finance3Texts.labels,
  texts: finance3Texts.texts,
})

export const statementCatalogs = {
  accounts: [
    { icon: 'bank', id: 'itau', label: 'Itaú PJ' },
    { icon: 'bank', id: 'conta-pagamentos', label: 'Conta de pagamentos' },
    { icon: 'other', id: 'reserva', label: 'Reserva de chargeback' },
    { icon: 'credit_card', id: 'cartao', label: 'Cartão corporativo' },
  ],
  periods: [
    { id: 'month', label: 'Este mês' },
    { id: 'previous', label: 'Mês anterior' },
    { id: 'quarter', label: 'Últimos 90 dias' },
  ],
}

export const statementRules = {
  definition: statementCollection,
  fields: { account: () => 'itau', period: () => ['month', 'quarter'] },
} satisfies CollectionRules<StatementLine>

const cardIncome = {
  label: 'Recebimentos de cartão',
  value: 'recebimentos-cartao',
}

const expenseCategories = [
  { label: 'Tarifas', value: 'tarifas' },
  { label: 'Estornos', value: 'estornos' },
]

/** The categories a line offers, by its direction; a refund keeps the category of the sale it returns. */
export const statementCategoryOptions = {
  in: [{ label: 'Recebimentos Pix', value: 'recebimentos-pix' }, cardIncome],
  none: [],
  out: expenseCategories,
  refund: [cardIncome, ...expenseCategories],
}

export const statementLines: readonly StatementLine[] = [
  {
    amountCents: 2_875_000,
    balanceCents: 2_875_000,
    canEdit: false,
    canOpen: false,
    categoryId: null,
    day: '2026-11-01',
    direction: 'none',
    id: 'fin-linha-1',
    kind: 'opening',
    title: 'Saldo inicial de novembro',
  },
  {
    amountCents: 1_436_500,
    balanceCents: 4_311_500,
    canEdit: true,
    canOpen: false,
    categoryId: 'recebimentos-pix',
    day: '2026-11-08',
    direction: 'in',
    id: 'fin-linha-2',
    kind: 'settlement',
    title: 'Liquidação de Pix da semana 45',
  },
  {
    amountCents: 2_210_300,
    balanceCents: 6_521_800,
    canEdit: true,
    canOpen: false,
    categoryId: 'recebimentos-cartao',
    day: '2026-11-12',
    direction: 'in',
    id: 'fin-linha-3',
    kind: 'settlement',
    title: 'Repasse da adquirente · D+30',
  },
  {
    amountCents: -84_320,
    balanceCents: 6_437_480,
    canEdit: true,
    canOpen: false,
    categoryId: 'tarifas',
    day: '2026-11-12',
    direction: 'out',
    id: 'fin-linha-4',
    kind: 'settlement',
    title: 'MDR do repasse de cartão',
  },
  {
    amountCents: -1_500_000,
    balanceCents: 4_937_480,
    canEdit: true,
    canOpen: false,
    categoryId: null,
    counterpartAccount: { label: 'Reserva de chargeback', type: 'other' },
    day: '2026-11-20',
    direction: 'out',
    id: 'fin-linha-6',
    kind: 'transfer_out',
    title: 'Reserva para disputas',
  },
  {
    amountCents: -2_000_000,
    balanceCents: 2_937_480,
    canEdit: true,
    canOpen: false,
    categoryId: null,
    counterpartAccount: { label: 'Conta de pagamentos', type: 'bank' },
    day: '2026-11-25',
    direction: 'out',
    id: 'fin-linha-7',
    kind: 'transfer_out',
    title: 'Saque para a conta de pagamentos',
  },
  {
    amountCents: -6_490,
    balanceCents: 2_930_990,
    canEdit: true,
    canOpen: false,
    categoryId: 'recebimentos-cartao',
    day: '2026-11-28',
    direction: 'out',
    id: 'fin-linha-5',
    kind: 'reversal',
    reason: 'Devolução do pedido #58166',
    title: 'Estorno ao cliente',
  },
  {
    amountCents: -600_000,
    balanceCents: 2_330_990,
    canEdit: true,
    canOpen: true,
    categoryId: null,
    counterpartAccount: { label: 'Cartão corporativo', type: 'credit_card' },
    day: '2026-11-28',
    direction: 'out',
    id: 'fin-linha-8',
    kind: 'transfer_out',
    title: 'Pagamento da fatura',
  },
]
