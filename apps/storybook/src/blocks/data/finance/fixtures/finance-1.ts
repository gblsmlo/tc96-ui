import { finance1Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import {
  accountTypeIcons,
  defineStatusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'

const entrySituations = [
  'open',
  'overdue',
  'settled',
  'renegotiated',
  'canceled',
] as const

const entryTypes = ['income', 'expense', 'transfer'] as const

const entryKinds = [
  'fee',
  'other_income',
  'expense',
  'transfer',
  'expense_reimbursement',
  'client_money_in',
  'client_money_out',
] as const

const entryFeeTypes = ['contractual', 'success', 'sucumbencia'] as const

type EntrySituation = (typeof entrySituations)[number]

interface Entry {
  accountId: string | null
  amountCents: number
  canEdit: boolean
  canEditAmount: boolean
  canEditDue: boolean
  canEditStatus: boolean
  canSettle: boolean
  caseId: string | null
  categoryId: string | null
  clientId: string | null
  counterpartAccountId?: string
  dueOn: string
  feeType: (typeof entryFeeTypes)[number] | null
  id: string
  kind: (typeof entryKinds)[number]
  /** Card accounts are left out of the choices of money that comes in. */
  offersCards: boolean
  ownerId: string | null
  situation: EntrySituation
  title: string
  type: (typeof entryTypes)[number]
  updatedAt: string
}

export const entriesCollection = defineCollection({
  key: 'finance-entries',
  record: { type: collectionType<Entry>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  views: { all: true, items: ['receivable', 'payable'], saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'feeType', size: 170, hideable: true, icon: 'feeType' },
    { id: 'client', sort: 'client', size: 200, hideable: true, icon: 'client' },
    { id: 'case', size: 220, hideable: true, icon: 'case' },
    {
      id: 'owner',
      size: 190,
      hideable: true,
      icon: 'person',
      loading: 'avatar',
    },
    { id: 'account', size: 190, hideable: true, icon: 'account' },
    { id: 'category', size: 180, hideable: true, icon: 'category' },
    { id: 'due', sort: 'due', size: 140, hideable: true, icon: 'due' },
    {
      id: 'situation',
      size: 160,
      hideable: true,
      icon: 'status',
      loading: 'badge',
    },
    { id: 'amount', sort: 'amount', size: 150, hideable: true, icon: 'amount' },
  ],
  sorts: ['due', 'amount', 'updated', 'client'],
  filters: {
    stage: { options: entrySituations, multiple: true, icon: 'status' },
    type: { options: entryTypes, icon: 'type' },
    kind: { options: entryKinds, icon: 'type' },
    feeType: { options: entryFeeTypes, icon: 'feeType' },
    account: { options: 'accounts', icon: 'account' },
    owner: { options: 'owners', icon: 'person' },
  },
  groupings: {
    stage: { field: 'situation', options: entrySituations },
    kind: { field: 'kind', options: entryKinds },
    client: { field: 'clientId', options: 'clients' },
    case: { field: 'caseId', options: 'cases' },
    owner: { field: 'ownerId', options: 'owners' },
  },
  actions: {
    settle: {
      on: 'selection',
      choices: 'settleAccounts',
      icon: 'settle',
      when: { canSettle: true },
    },
    owner: {
      on: 'selection',
      choices: 'owners',
      icon: 'person',
      when: { canEdit: true },
    },
    exportSelected: { on: 'selection', icon: 'export' },
    delete: { on: 'selection', icon: 'delete', tone: 'destructive' },
  },
  edits: [
    'accountId',
    'amountCents',
    'categoryId',
    'dueOn',
    'ownerId',
    'situation',
  ],
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 20,
    visibleColumns: ['title', 'client', 'case', 'due', 'situation', 'amount'],
  },
  labels: finance1Texts.labels,
  texts: finance1Texts.texts,
})

const accounts = [
  { icon: 'bank', id: 'itau', label: 'Itaú PJ' },
  { icon: 'bank', id: 'bb', label: 'Banco do Brasil' },
  { icon: 'cash', id: 'caixa', label: 'Caixa do escritório' },
  { icon: 'credit_card', id: 'cartao', label: 'Cartão corporativo' },
] as const

const cashAccounts = accounts.filter(({ icon }) => icon !== 'credit_card')

const clients = [
  { id: 'moinho', label: 'Moinho Santa Clara Ltda.' },
  { id: 'transvale', label: 'TransVale Logística S.A.' },
  { id: 'helena', label: 'Helena Prado' },
  { id: 'orion', label: 'Orion Tecnologia Ltda.' },
  { id: 'clinica', label: 'Clínica Vida Plena' },
]

const cases = [
  { id: 'cobranca-farinha', label: 'Ação de cobrança' },
  { id: 'trabalhista-motorista', label: 'Reclamação trabalhista' },
  { id: 'inventario-prado', label: 'Inventário de Joaquim Prado' },
  { id: 'consultoria-orion', label: 'Consultoria societária' },
]

const owners = [
  { id: 'beatriz', label: 'Beatriz Nogueira' },
  { id: 'rafael', label: 'Rafael Antunes' },
  { id: 'camila', label: 'Camila Duarte' },
  { id: 'thiago', label: 'Thiago Freitas' },
]

export const entryCatalogs = { accounts, cases, clients, owners }

/** The accounts Pay offers: without the cards when the selection holds money that comes in. */
export const settleAccounts = { income: cashAccounts, other: accounts }

const accountOptionsOf = (list: readonly (typeof accounts)[number][]) =>
  list.map(({ icon, id, label }) => ({
    icon: accountTypeIcons[icon],
    label,
    value: id,
  }))

export const entryAccountOptions = accountOptionsOf(accounts)
export const entryCashAccountOptions = accountOptionsOf(cashAccounts)

export const entryOwnerOptions = owners.map(({ id, label }) => ({
  label,
  value: id,
}))

export const entryCategoryOptions = {
  expense: [
    { label: 'Custas processuais', value: 'custas' },
    { label: 'Aluguel', value: 'aluguel' },
    { label: 'Software', value: 'software' },
  ],
  income: [
    { label: 'Honorários', value: 'honorarios' },
    { label: 'Reembolsos', value: 'reembolsos' },
  ],
  transfer: [],
}

const situationAppearance = defineStatusAppearance<EntrySituation>({
  canceled: 'canceled',
  open: 'open',
  overdue: 'overdue',
  renegotiated: 'renegotiated',
  settled: 'paid',
})

const situationOptionsOf = (values: readonly EntrySituation[]) =>
  values.map((value) => ({
    ...situationAppearance[value],
    label: finance1Texts.labels.options.stage[value],
    value,
  }))

/** The date makes an entry overdue, never the person, and an overdue one does not go back to open. */
export const entrySituationOptions = {
  onTime: situationOptionsOf(['open', 'settled', 'renegotiated', 'canceled']),
  overdue: situationOptionsOf([
    'overdue',
    'settled',
    'renegotiated',
    'canceled',
  ]),
}

export const entryDirections = {
  expense: 'out',
  income: 'in',
  transfer: 'none',
} as const

const isUnsettled = ({ situation }: Entry) =>
  situation === 'open' || situation === 'overdue'

export const entriesRules = {
  definition: entriesCollection,
  fields: {
    account: 'accountId',
    amount: 'amountCents',
    due: 'dueOn',
    updated: 'updatedAt',
  },
  groups: {
    case: cases.map(({ id }) => id),
    client: clients.map(({ id }) => id),
    owner: owners.map(({ id }) => id),
  },
  inView: (entry, view) =>
    isUnsettled(entry) &&
    (view === 'payable'
      ? entry.kind === 'expense'
      : entry.kind === 'fee' || entry.kind === 'other_income'),
} satisfies CollectionRules<Entry>

export const entrySavedViews = [
  {
    id: 'view-vencidos',
    label: 'Lançamentos vencidos',
    settings: { filters: { stage: ['overdue'] }, view: null },
  },
  {
    id: 'view-beatriz',
    label: 'Honorários da Beatriz',
    settings: { filters: { owner: 'beatriz' }, view: 'receivable' },
  },
] as const

type EntryFields = Partial<Entry> &
  Pick<
    Entry,
    'amountCents' | 'dueOn' | 'id' | 'kind' | 'title' | 'type' | 'updatedAt'
  >

const entry = ({ canEdit = true, ...fields }: EntryFields): Entry => ({
  accountId: null,
  canEdit,
  canEditAmount: canEdit,
  canEditDue: canEdit,
  canEditStatus: canEdit,
  canSettle: true,
  caseId: null,
  categoryId: null,
  clientId: null,
  feeType: null,
  offersCards: fields.type !== 'income',
  ownerId: null,
  situation: 'open',
  ...fields,
})

export const entries: readonly Entry[] = [
  entry({
    accountId: 'itau',
    amountCents: 450_000,
    caseId: 'cobranca-farinha',
    categoryId: 'honorarios',
    clientId: 'moinho',
    dueOn: '2026-11-10',
    feeType: 'contractual',
    id: 'lanc-101',
    kind: 'fee',
    ownerId: 'beatriz',
    situation: 'overdue',
    title: 'Honorários contratuais de novembro',
    type: 'income',
    updatedAt: '2026-11-24T14:10:00.000Z',
  }),
  entry({
    accountId: 'bb',
    amountCents: 125_000,
    caseId: 'trabalhista-motorista',
    categoryId: 'custas',
    clientId: 'transvale',
    dueOn: '2026-12-03',
    id: 'lanc-102',
    kind: 'expense',
    ownerId: 'rafael',
    title: 'Custas de distribuição',
    type: 'expense',
    updatedAt: '2026-11-25T09:30:00.000Z',
  }),
  entry({
    accountId: 'itau',
    amountCents: 980_000,
    canEdit: false,
    canSettle: false,
    caseId: 'cobranca-farinha',
    categoryId: 'honorarios',
    clientId: 'moinho',
    dueOn: '2026-10-30',
    feeType: 'success',
    id: 'lanc-103',
    kind: 'fee',
    ownerId: 'beatriz',
    situation: 'settled',
    title: 'Honorários de êxito do acordo',
    type: 'income',
    updatedAt: '2026-10-31T16:00:00.000Z',
  }),
  entry({
    accountId: 'itau',
    amountCents: 1_500_000,
    canEdit: false,
    caseId: 'inventario-prado',
    clientId: 'helena',
    dueOn: '2026-11-20',
    id: 'lanc-104',
    kind: 'client_money_in',
    ownerId: 'camila',
    title: 'Valor recebido do alvará',
    type: 'income',
    updatedAt: '2026-11-20T11:45:00.000Z',
  }),
  entry({
    accountId: 'itau',
    amountCents: 1_200_000,
    canEdit: false,
    caseId: 'inventario-prado',
    clientId: 'helena',
    dueOn: '2026-12-05',
    id: 'lanc-105',
    kind: 'client_money_out',
    ownerId: 'camila',
    title: 'Repasse à herdeira',
    type: 'expense',
    updatedAt: '2026-11-22T10:00:00.000Z',
  }),
  entry({
    accountId: 'bb',
    amountCents: 38_000,
    caseId: 'trabalhista-motorista',
    categoryId: 'reembolsos',
    clientId: 'transvale',
    dueOn: '2026-11-18',
    id: 'lanc-106',
    kind: 'expense_reimbursement',
    ownerId: 'rafael',
    situation: 'overdue',
    title: 'Reembolso de diligência',
    type: 'income',
    updatedAt: '2026-11-19T08:15:00.000Z',
  }),
  entry({
    accountId: 'itau',
    amountCents: 320_000,
    canEdit: false,
    canEditStatus: true,
    canSettle: false,
    caseId: 'trabalhista-motorista',
    categoryId: 'honorarios',
    clientId: 'transvale',
    dueOn: '2027-01-15',
    feeType: 'sucumbencia',
    id: 'lanc-107',
    kind: 'fee',
    ownerId: 'thiago',
    situation: 'renegotiated',
    title: 'Honorários de sucumbência',
    type: 'income',
    updatedAt: '2026-11-12T15:20:00.000Z',
  }),
  entry({
    accountId: 'itau',
    amountCents: 600_000,
    canEditDue: false,
    canEditStatus: false,
    caseId: 'consultoria-orion',
    categoryId: 'honorarios',
    clientId: 'orion',
    dueOn: '2026-12-01',
    feeType: 'contractual',
    id: 'lanc-108',
    kind: 'fee',
    title: 'Mensalidade da consultoria societária',
    type: 'income',
    updatedAt: '2026-11-25T17:05:00.000Z',
  }),
  entry({
    accountId: 'itau',
    amountCents: 300_000,
    canSettle: false,
    counterpartAccountId: 'caixa',
    dueOn: '2026-11-12',
    id: 'lanc-109',
    kind: 'transfer',
    situation: 'settled',
    title: 'Transferência para o caixa',
    type: 'transfer',
    updatedAt: '2026-11-12T13:00:00.000Z',
  }),
  entry({
    accountId: 'bb',
    amountCents: 680_000,
    categoryId: 'aluguel',
    dueOn: '2026-12-05',
    id: 'lanc-110',
    kind: 'expense',
    ownerId: 'thiago',
    title: 'Aluguel do escritório de dezembro',
    type: 'expense',
    updatedAt: '2026-11-26T09:00:00.000Z',
  }),
  entry({
    accountId: 'bb',
    amountCents: 59_900,
    canEdit: false,
    canSettle: false,
    categoryId: 'software',
    dueOn: '2026-11-03',
    id: 'lanc-111',
    kind: 'expense',
    ownerId: 'thiago',
    situation: 'canceled',
    title: 'Assinatura do sistema de prazos',
    type: 'expense',
    updatedAt: '2026-11-06T13:40:00.000Z',
  }),
  entry({
    amountCents: 180_000,
    clientId: 'orion',
    dueOn: '2026-12-10',
    id: 'lanc-112',
    kind: 'other_income',
    title: 'Parecer tributário avulso',
    type: 'income',
    updatedAt: '2026-11-27T10:20:00.000Z',
  }),
  entry({
    accountId: 'caixa',
    amountCents: 54_000,
    canEdit: false,
    canSettle: false,
    categoryId: 'custas',
    clientId: 'orion',
    dueOn: '2026-11-05',
    id: 'lanc-113',
    kind: 'expense',
    ownerId: 'thiago',
    title: 'Certidões da junta comercial',
    type: 'expense',
    updatedAt: '2026-11-06T11:10:00.000Z',
  }),
  entry({
    accountId: 'itau',
    amountCents: 250_000,
    categoryId: 'honorarios',
    clientId: 'clinica',
    dueOn: '2026-12-15',
    feeType: 'contractual',
    id: 'lanc-114',
    kind: 'fee',
    ownerId: 'beatriz',
    title: 'Honorários da revisão de contrato de locação',
    type: 'income',
    updatedAt: '2026-11-28T15:45:00.000Z',
  }),
  entry({
    accountId: 'cartao',
    amountCents: 89_900,
    categoryId: 'software',
    dueOn: '2026-12-08',
    id: 'lanc-115',
    kind: 'expense',
    ownerId: 'thiago',
    title: 'Assinatura de jurisprudência',
    type: 'expense',
    updatedAt: '2026-11-29T09:15:00.000Z',
  }),
  entry({
    accountId: 'itau',
    amountCents: 420_000,
    canSettle: false,
    counterpartAccountId: 'cartao',
    dueOn: '2026-11-26',
    id: 'lanc-116',
    kind: 'transfer',
    situation: 'settled',
    title: 'Pagamento da fatura',
    type: 'transfer',
    updatedAt: '2026-11-26T10:30:00.000Z',
  }),
  entry({
    accountId: 'cartao',
    amountCents: 12_900,
    categoryId: 'reembolsos',
    dueOn: '2026-12-12',
    id: 'lanc-117',
    kind: 'expense_reimbursement',
    offersCards: true,
    ownerId: 'thiago',
    title: 'Estorno da assinatura de jurisprudência',
    type: 'income',
    updatedAt: '2026-11-30T09:00:00.000Z',
  }),
]
