import type { Stats8Summary } from '@tc96/blocks/application/stats/stats-8'
import type {
  FinanceAccount,
  FinanceEntry,
  FinancePerson,
} from '@tc96/blocks/data/finance/finance-1'
import type { EntryCatalogs } from '../../api/entries.ts'

export const owners: FinancePerson[] = [
  { id: 'igor', label: 'Igor Tavares' },
  { id: 'marina', label: 'Marina Albuquerque' },
]

export const accounts: FinanceAccount[] = [
  { id: 'itau', label: 'Itaú PJ', type: 'bank' },
  { id: 'conta-pagamentos', label: 'Conta de pagamentos', type: 'bank' },
  { id: 'reserva', label: 'Reserva de chargeback', type: 'other' },
  { id: 'cartao', label: 'Cartão corporativo', type: 'credit_card' },
]

export const entries: FinanceEntry[] = [
  {
    accountId: 'cartao',
    amountCents: 245000,
    canEdit: true,
    canSettle: true,
    caseId: null,
    categoryId: null,
    clientId: null,
    dueOn: '2026-12-07',
    feeType: null,
    id: 'fin-lanc-1',
    kind: 'expense',
    ownerId: 'igor',
    situation: 'open',
    title: 'Infraestrutura de nuvem',
    updatedAt: '2026-11-28T11:00:00.000Z',
  },
  {
    accountId: 'itau',
    amountCents: 600000,
    canEdit: true,
    canSettle: false,
    caseId: null,
    categoryId: null,
    clientId: null,
    counterpartAccountId: 'cartao',
    dueOn: '2026-11-28',
    feeType: null,
    id: 'fin-lanc-2',
    kind: 'transfer',
    ownerId: null,
    situation: 'settled',
    title: 'Pagamento da fatura',
    updatedAt: '2026-11-28T09:00:00.000Z',
  },
]

export const summary: Stats8Summary = {
  account: 'Itaú PJ',
  closingBalanceCents: 2_330_990,
  from: '2026-11-01',
  inflowCents: 3_646_800,
  inflowChange: 3_646_800 / 3_020_000 - 1,
  openingBalanceCents: 2_875_000,
  outflowCents: 4_190_810,
  outflowChange: 4_190_810 / 2_900_000 - 1,
  previousPeriod: 'outubro',
  scope: 'account',
  status: 'divergent',
  to: '2026-11-30',
}

export const dialog: EntryCatalogs['dialog'] = {
  accounts: [
    { id: 'itau', isDefault: true, label: 'Itaú PJ', type: 'bank' },
    { id: 'recebimentos', label: 'Conta de recebimentos', type: 'bank' },
    { id: 'reserva', label: 'Reserva operacional', type: 'other' },
    { id: 'cartao', label: 'Cartão corporativo', type: 'credit_card' },
  ],
  categories: [
    { direction: 'income', id: 'assinaturas', label: 'Assinaturas' },
    { direction: 'income', id: 'implantacao', label: 'Implantação' },
    { direction: 'expense', id: 'hospedagem', label: 'Hospedagem e nuvem' },
    { direction: 'expense', id: 'folha', label: 'Folha de pagamento' },
    { direction: 'expense', id: 'marketing', label: 'Marketing' },
  ],
  clients: [
    { label: 'Atlas Logística Ltda.', value: 'atlas' },
    { label: 'Nimbus Educação', value: 'nimbus' },
    { label: 'Trilha Saúde Digital', value: 'trilha' },
    { label: 'Órbita Varejo S.A.', value: 'orbita' },
    { label: 'Studio Pixel', value: 'pixel' },
  ],
  currentUserId: 'marina',
  owners: [
    { fallback: 'MA', label: 'Marina Albuquerque', value: 'marina' },
    { fallback: 'IT', label: 'Igor Tavares', value: 'igor' },
    { fallback: 'PS', label: 'Paula Sampaio', value: 'paula' },
  ],
}
