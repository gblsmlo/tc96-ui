import { finance7Texts } from '@tc96/locales/pt-BR/blocks/data/finance'
import { collectionType, defineCollection } from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

type AccountType = 'bank' | 'cash' | 'other'

interface AccountBalance {
  archived: boolean
  balanceCents: number
  canArchive: boolean
  /** Adjust balance, Edit and Transfer are offered. */
  canEdit: boolean
  /** The balance at the end of the month, after what is still expected. */
  expectedBalanceCents: number
  id: string
  institution: string | null
  lastMovementOn: string | null
  title: string
  type: AccountType
}

export const accountsCollection = defineCollection({
  key: 'finance-account-balances',
  record: { type: collectionType<AccountBalance>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  columns: [
    { id: 'title', sort: 'title', size: 300, loading: 'title' },
    { id: 'institution', size: 200, hideable: true },
    { id: 'balance', sort: 'balance', size: 170, icon: 'balance' },
    {
      id: 'expected',
      sort: 'expected',
      size: 190,
      hideable: true,
      icon: 'balance',
    },
    {
      id: 'lastMovement',
      sort: 'lastMovement',
      size: 170,
      hideable: true,
      icon: 'date',
    },
  ],
  sorts: ['title', 'balance', 'expected', 'lastMovement'],
  filters: {
    archived: { options: ['include', 'only'], icon: 'archived' },
  },
  groupings: { type: { field: 'type', options: 'types' } },
  actions: {
    edit: { on: 'row', icon: 'edit', when: { canEdit: true } },
    adjust: { on: 'row', icon: 'adjust', when: { canEdit: true } },
    transfer: { on: 'row', icon: 'transfer', when: { canEdit: true } },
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
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: {
    groupBy: 'type',
    pageSize: 20,
    sort: { id: 'title', direction: 'asc' },
  },
  labels: finance7Texts.labels,
  texts: finance7Texts.texts,
})

const { accountTypes } = finance7Texts.texts

export const accountCatalogs = {
  types: [
    { icon: 'bank', id: 'bank', label: accountTypes.bank },
    { icon: 'cash', id: 'cash', label: accountTypes.cash },
    { icon: 'other', id: 'other', label: accountTypes.other },
  ],
} as const

export const accountsRules = {
  definition: accountsCollection,
  fields: {
    balance: 'balanceCents',
    expected: 'expectedBalanceCents',
    lastMovement: 'lastMovementOn',
  },
  groups: { type: ['bank', 'cash', 'other'] },
} satisfies CollectionRules<AccountBalance>

function totalOf(accounts: readonly AccountBalance[]) {
  return {
    balance: accounts.reduce((sum, { balanceCents }) => sum + balanceCents, 0),
    expected: accounts.reduce(
      (sum, { expectedBalanceCents }) => sum + expectedBalanceCents,
      0,
    ),
  }
}

/** What the app sends with the accounts: the total of them all and of each type. */
export function accountTotalsOf(accounts: readonly AccountBalance[]) {
  const ofType = (type: AccountType) =>
    totalOf(accounts.filter((account) => account.type === type))
  return {
    all: totalOf(accounts),
    bank: ofType('bank'),
    cash: ofType('cash'),
    other: ofType('other'),
  }
}

const account = (
  fields: Omit<AccountBalance, 'archived' | 'canArchive' | 'canEdit'>,
): AccountBalance => ({
  archived: false,
  canArchive: true,
  canEdit: true,
  ...fields,
})

export const accountBalances: readonly AccountBalance[] = [
  account({
    balanceCents: 843_217,
    expectedBalanceCents: 391_045,
    id: 'joint',
    institution: 'Itaú',
    lastMovementOn: '2026-12-27',
    title: 'Conta conjunta da casa',
    type: 'bank',
  }),
  account({
    balanceCents: 327_090,
    expectedBalanceCents: 284_590,
    id: 'helena',
    institution: 'Nubank',
    lastMovementOn: '2026-12-26',
    title: 'Conta da Helena',
    type: 'bank',
  }),
  account({
    balanceCents: -18_432,
    expectedBalanceCents: 241_000,
    id: 'rafael',
    institution: 'Banco do Brasil',
    lastMovementOn: '2026-12-24',
    title: 'Conta do Rafael',
    type: 'bank',
  }),
  account({
    balanceCents: 2_400_000,
    expectedBalanceCents: 2_450_000,
    id: 'reserve',
    institution: 'Itaú',
    lastMovementOn: '2026-12-01',
    title: 'Reserva de emergência',
    type: 'bank',
  }),
  account({
    balanceCents: 1_260_000,
    expectedBalanceCents: 1_290_000,
    id: 'children',
    institution: 'Caixa Econômica Federal',
    lastMovementOn: '2026-12-05',
    title: 'Poupança da Lia e do Theo',
    type: 'bank',
  }),
  {
    archived: true,
    balanceCents: 0,
    canArchive: true,
    canEdit: false,
    expectedBalanceCents: 0,
    id: 'old',
    institution: 'Santander',
    lastMovementOn: '2025-08-14',
    title: 'Conta antiga do Rafael',
    type: 'bank',
  },
  account({
    balanceCents: 18_000,
    expectedBalanceCents: 12_000,
    id: 'wallet-helena',
    institution: null,
    lastMovementOn: '2026-12-22',
    title: 'Carteira da Helena',
    type: 'cash',
  }),
  account({
    balanceCents: 9_550,
    expectedBalanceCents: 9_550,
    id: 'wallet-rafael',
    institution: null,
    lastMovementOn: '2026-12-19',
    title: 'Carteira do Rafael',
    type: 'cash',
  }),
  account({
    balanceCents: 14_200,
    expectedBalanceCents: 16_200,
    id: 'piggy',
    institution: null,
    lastMovementOn: null,
    title: 'Cofrinho do Theo',
    type: 'cash',
  }),
  account({
    balanceCents: 1_835_040,
    expectedBalanceCents: 1_848_000,
    id: 'treasury',
    institution: 'Tesouro Direto',
    lastMovementOn: '2026-12-15',
    title: 'Tesouro Selic',
    type: 'other',
  }),
  account({
    balanceCents: 61_235,
    expectedBalanceCents: 21_235,
    id: 'meal',
    institution: 'Alelo',
    lastMovementOn: '2026-12-27',
    title: 'Vale-alimentação da Helena',
    type: 'other',
  }),
]
