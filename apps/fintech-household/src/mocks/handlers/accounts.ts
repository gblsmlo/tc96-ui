import { http, HttpResponse } from 'msw/http'
import type { AccountDetails } from '../../api/accounts.ts'
import { accountBalances, statementOf } from '../../domain/balances.ts'
import {
  financialMonth,
  financialMonthOf,
  inMonth,
} from '../../domain/months.ts'
import type { Account, AccountType } from '../../domain/types.ts'
import {
  type InWorkspace,
  refusal,
  requireFound,
  requireWorkspace,
  requireWritable,
} from '../access.ts'
import { today } from '../records/today.ts'
import { store } from '../store.ts'

const path = '/api/workspaces/:workspaceId/accounts'

const types: readonly AccountType[] = [
  'checking',
  'savings',
  'cash',
  'investment',
]

const ownOf = <T extends { workspaceId: string }>(
  { workspace }: InWorkspace,
  records: readonly T[],
) => records.filter(({ workspaceId }) => workspaceId === workspace.id)

/** Each account of the workspace with its balances at the end of the current month. */
function overviewsOf(access: InWorkspace) {
  const accounts = ownOf(access, store.accounts)
  const month = financialMonthOf(today, access.startDay)
  const balances = accountBalances({
    accounts,
    cards: ownOf(access, store.cards),
    financialMonth: month,
    today,
    transactions: ownOf(access, store.transactions),
  })
  return {
    month,
    overviews: accounts.flatMap((account) =>
      balances
        .filter(({ accountId }) => accountId === account.id)
        .map(({ balanceCents, expectedBalanceCents }) => ({
          account,
          balanceCents,
          expectedBalanceCents,
        })),
    ),
  }
}

const requireAccount = (access: InWorkspace, accountId: unknown) =>
  requireFound(
    ownOf(access, store.accounts).find(({ id }) => id === accountId),
    'Conta não encontrada.',
  )

function detailsFrom(body: AccountDetails): AccountDetails {
  const name = body.name?.trim()
  const { openingBalanceCents, type } = body
  if (!name) throw refusal(422, 'Informe o nome da conta.')
  if (!types.includes(type)) throw refusal(422, 'Escolha o tipo da conta.')
  if (!Number.isSafeInteger(openingBalanceCents))
    throw refusal(422, 'Informe um saldo inicial válido.')
  return {
    institution: body.institution?.trim() || null,
    name,
    openingBalanceCents,
    type,
  }
}

function requireNoCard(access: InWorkspace, account: Account) {
  const names = ownOf(access, store.cards)
    .filter(
      ({ archived, payingAccountId }) =>
        !archived && payingAccountId === account.id,
    )
    .map(({ name }) => name)
  if (names.length)
    throw refusal(
      422,
      `Esta conta paga a fatura de ${new Intl.ListFormat('pt-BR').format(names)}. Troque a conta que paga no cartão antes de arquivar.`,
    )
}

export const accountHandlers = [
  http.get(path, ({ params }) => {
    const { month, overviews } = overviewsOf(requireWorkspace(params))
    const active = overviews.filter(({ account }) => !account.archived)
    return HttpResponse.json({
      accounts: overviews,
      month,
      totalCents: active.reduce(
        (total, { balanceCents }) => total + balanceCents,
        0,
      ),
      totalExpectedCents: active.reduce(
        (total, { expectedBalanceCents }) => total + expectedBalanceCents,
        0,
      ),
    })
  }),
  http.post(path, async ({ params, request }) => {
    const access = requireWritable(params)
    const account: Account = {
      ...detailsFrom((await request.json()) as AccountDetails),
      archived: false,
      id: crypto.randomUUID(),
      workspaceId: access.workspace.id,
    }
    store.accounts.push(account)
    return HttpResponse.json(account, { status: 201 })
  }),
  http.patch(`${path}/:accountId`, async ({ params, request }) => {
    const access = requireWritable(params)
    const account = requireAccount(access, params.accountId)
    const { archived, ...change } = (await request.json()) as Partial<
      AccountDetails & { archived: boolean }
    >
    if (archived === undefined)
      Object.assign(account, detailsFrom({ ...account, ...change }))
    else {
      if (archived) requireNoCard(access, account)
      account.archived = archived
    }
    return HttpResponse.json(account)
  }),
  http.get(`${path}/:accountId/statement`, ({ params, request }) => {
    const access = requireWorkspace(params)
    const account = requireAccount(access, params.accountId)
    const asked = new URL(request.url).searchParams.get('month')
    const month = asked
      ? financialMonth(asked, access.startDay)
      : financialMonthOf(today, access.startDay)
    const lines = statementOf(account, ownOf(access, store.transactions))
    const before = lines.findLast(
      ({ transaction }) => transaction.date < month.start,
    )
    return HttpResponse.json({
      ...overviewsOf(access).overviews.find(
        (overview) => overview.account.id === account.id,
      ),
      accounts: ownOf(access, store.accounts),
      cards: ownOf(access, store.cards),
      categories: ownOf(access, store.categories),
      lines: lines.filter(({ transaction }) =>
        inMonth(transaction.date, month),
      ),
      month,
      openingCents: before?.balanceCents ?? account.openingBalanceCents,
    })
  }),
]
