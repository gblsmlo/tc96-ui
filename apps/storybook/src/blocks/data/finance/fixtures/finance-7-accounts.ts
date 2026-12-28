import type {
  AccountBalance,
  AccountBalanceSum,
  AccountBalanceTotals,
} from '@tc96/blocks/data/finance/finance-7'

const account = (
  id: string,
  title: string,
  type: AccountBalance['type'],
  institution: string | null,
  balanceCents: number,
  expectedBalanceCents: number,
  lastMovementOn: string | null,
  archived = false,
): AccountBalance => ({
  archived,
  balanceCents,
  canAdjust: !archived,
  canArchive: true,
  canEdit: !archived,
  canTransfer: !archived,
  expectedBalanceCents,
  id,
  institution,
  lastMovementOn,
  title,
  type,
})

/** The accounts of the home Helena and Rafael share and the ones each of them keeps. */
export const householdAccounts: readonly AccountBalance[] = [
  account(
    'joint',
    'Conta conjunta da casa',
    'bank',
    'Itaú',
    843_217,
    391_045,
    '2026-12-27',
  ),
  account(
    'helena',
    'Conta da Helena',
    'bank',
    'Nubank',
    327_090,
    284_590,
    '2026-12-26',
  ),
  account(
    'rafael',
    'Conta do Rafael',
    'bank',
    'Banco do Brasil',
    -18_432,
    241_000,
    '2026-12-24',
  ),
  account(
    'reserve',
    'Reserva de emergência',
    'bank',
    'Itaú',
    2_400_000,
    2_450_000,
    '2026-12-01',
  ),
  account(
    'children',
    'Poupança da Lia e do Theo',
    'bank',
    'Caixa Econômica Federal',
    1_260_000,
    1_290_000,
    '2026-12-05',
  ),
  account(
    'old',
    'Conta antiga do Rafael',
    'bank',
    'Santander',
    0,
    0,
    '2025-08-14',
    true,
  ),
  account(
    'wallet-helena',
    'Carteira da Helena',
    'cash',
    null,
    18_000,
    12_000,
    '2026-12-22',
  ),
  account(
    'wallet-rafael',
    'Carteira do Rafael',
    'cash',
    null,
    9_550,
    9_550,
    '2026-12-19',
  ),
  account('piggy', 'Cofrinho do Theo', 'cash', null, 14_200, 16_200, null),
  account(
    'treasury',
    'Tesouro Selic',
    'other',
    'Tesouro Direto',
    1_835_040,
    1_848_000,
    '2026-12-15',
  ),
  account(
    'meal',
    'Vale-alimentação da Helena',
    'other',
    'Alelo',
    61_235,
    21_235,
    '2026-12-27',
  ),
]

const add = (sum: AccountBalanceSum, account: AccountBalance) => ({
  balanceCents: sum.balanceCents + account.balanceCents,
  expectedBalanceCents: sum.expectedBalanceCents + account.expectedBalanceCents,
})

const nothing: AccountBalanceSum = { balanceCents: 0, expectedBalanceCents: 0 }

/** What the server adds up over every account its filters keep, before it cuts the page. */
export function accountTotalsOf(
  accounts: readonly AccountBalance[],
): AccountBalanceTotals {
  const byType: Partial<Record<AccountBalance['type'], AccountBalanceSum>> = {}
  for (const account of accounts)
    byType[account.type] = add(byType[account.type] ?? nothing, account)
  return { all: accounts.reduce(add, nothing), byType }
}

export const householdAccountTotals = accountTotalsOf(
  householdAccounts.filter(({ archived }) => !archived),
)
