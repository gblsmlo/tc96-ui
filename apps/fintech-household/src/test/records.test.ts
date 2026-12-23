import { describe, expect, test } from 'vitest'
import { inviteStatus, visibleWorkspaces } from '../domain/access.ts'
import { accountBalances } from '../domain/balances.ts'
import { budgetProgress } from '../domain/budget.ts'
import { closingIssues } from '../domain/closing.ts'
import { goalProgress } from '../domain/goals.ts'
import { invoicesOf, unpaidInvoicesOf } from '../domain/invoices.ts'
import { financialMonth } from '../domain/months.ts'
import type { Month } from '../domain/types.ts'
import { today } from '../mocks/records/today.ts'
import { store } from '../mocks/store.ts'

const of = <R extends { workspaceId: string }>(
  records: readonly R[],
  workspaceId: string,
) => records.filter((record) => record.workspaceId === workspaceId)

const issuesOf = (workspaceId: string, month: Month, startDay: number) =>
  closingIssues({
    cards: of(store.cards, workspaceId),
    financialMonth: financialMonth(month, startDay),
    today,
    transactions: of(store.transactions, workspaceId),
  })

const invoicesOfCard = (id: string) => {
  const card = store.cards.find((candidate) => candidate.id === id)
  if (!card) throw new Error(`no card ${id}`)
  return invoicesOf(card, store.transactions, today)
}

test('the ids are unique and every reference exists in the same workspace', () => {
  const ids = store.transactions.map(({ id }) => id)
  expect(new Set(ids).size).toBe(ids.length)
  for (const transaction of store.transactions) {
    const own = (records: readonly { id: string; workspaceId: string }[]) => [
      null,
      ...of(records, transaction.workspaceId).map(({ id }) => id),
    ]
    expect(own(store.accounts)).toContain(transaction.accountId)
    expect(own(store.accounts)).toContain(transaction.counterpartAccountId)
    expect(own(store.cards)).toContain(transaction.cardId)
    expect(own(store.categories)).toContain(transaction.categoryId)
    for (const tagId of transaction.tagIds)
      expect(own(store.tags)).toContain(tagId)
  }
  for (const { categoryId, workspaceId } of store.budgetLines)
    expect(of(store.categories, workspaceId).map(({ id }) => id)).toContain(
      categoryId,
    )
})

test('no purchase on a card is expected, and none names an account', () => {
  const purchases = store.transactions.filter(
    ({ cardId, kind }) => cardId && kind === 'expense',
  )
  expect(purchases.length).toBeGreaterThan(0)
  expect(
    purchases.filter(
      ({ accountId, status }) => accountId !== null || status !== 'settled',
    ),
  ).toEqual([])
})

test('one card of the home waits for payment, the other is paid, both have an open invoice', () => {
  const nubank = invoicesOfCard('card-nubank')
  const itau = invoicesOfCard('card-itau')
  expect(
    unpaidInvoicesOf(nubank).map(({ dueOn, month, status }) => [
      month,
      status,
      dueOn,
    ]),
  ).toEqual([['2026-12', 'closed', '2026-12-25']])
  expect(unpaidInvoicesOf(itau)).toEqual([])
  expect(itau.find(({ month }) => month === '2026-12')).toMatchObject({
    dueOn: '2026-12-14',
    status: 'paid',
  })
  for (const invoices of [nubank, itau]) {
    const open = invoices.find(({ status }) => status === 'open')
    expect(open?.month).toBe('2027-01')
    expect(open?.totalCents).toBeGreaterThan(0)
    expect(invoices.at(-1)?.status).toBe('future')
  }
})

describe('the months of the home', () => {
  test('September and October are closed and had nothing pending', () => {
    expect(
      of(store.closings, 'ws-casa').map(({ month, summary }) => [
        month,
        summary.surplusCents > 0,
      ]),
    ).toEqual([
      ['2026-09', true],
      ['2026-10', true],
    ])
    expect(issuesOf('ws-casa', '2026-09', 1)).toEqual([])
    expect(issuesOf('ws-casa', '2026-10', 1)).toEqual([])
  })

  test('only an expense with no category stops November', () => {
    expect(issuesOf('ws-casa', '2026-11', 1)).toEqual([
      { count: 1, type: 'uncategorized' },
    ])
  })

  test('December has not ended and has bills and an invoice to pay', () => {
    expect(issuesOf('ws-casa', '2026-12', 1).map(({ type }) => type)).toEqual([
      'not_ended',
      'expected',
      'unpaid_invoice',
    ])
  })

  test('December has one line over and one near the limit', () => {
    const lines = budgetProgress({
      categories: of(store.categories, 'ws-casa'),
      financialMonth: financialMonth('2026-12', 1),
      lines: of(store.budgetLines, 'ws-casa'),
      transactions: of(store.transactions, 'ws-casa'),
    })
    const idsOf = (wanted: string) =>
      lines
        .filter(({ status }) => status === wanted)
        .map(({ categoryId }) => categoryId)
    expect(idsOf('over')).toEqual(['cat-market'])
    expect(idsOf('warning')).toEqual(['cat-leisure'])
  })
})

test('November of Helena, which starts on day 5, is ready to close', () => {
  expect(issuesOf('ws-helena', '2026-11', 5)).toEqual([])
})

test('the workspace of Caio is never visible to Helena', () => {
  const [organization] = store.organizations
  if (!organization) throw new Error('no organization')
  const seenBy = (personId: string) =>
    visibleWorkspaces({
      organization,
      personId,
      workspaces: store.workspaces,
    }).map(({ id }) => id)
  expect(seenBy('helena')).toEqual(['ws-casa', 'ws-helena'])
  expect(seenBy('caio')).toEqual(['ws-casa', 'ws-caio'])
  expect(seenBy('lucia')).toEqual(['ws-casa'])
  expect(
    store.notifications.filter(
      ({ personId, workspaceId }) => !seenBy(personId).includes(workspaceId),
    ),
  ).toEqual([])
})

test('no account goes below zero, and the savings hold what the goals set aside', () => {
  for (const { id } of store.workspaces)
    for (const balance of accountBalances({
      accounts: of(store.accounts, id),
      cards: of(store.cards, id),
      financialMonth: financialMonth('2026-12', id === 'ws-helena' ? 5 : 1),
      today,
      transactions: of(store.transactions, id),
    })) {
      const setAside = store.goals
        .flatMap(({ contributions }) => contributions)
        .filter(({ accountId }) => accountId === balance.accountId)
        .reduce((total, { amountCents }) => total + amountCents, 0)
      expect(balance.balanceCents).toBeGreaterThanOrEqual(setAside)
      expect(balance.expectedBalanceCents).toBeGreaterThanOrEqual(setAside)
    }
})

test('the goals are active, reached and late, and October filled one of them', () => {
  expect(
    store.goals.map((goal) => [goal.id, goalProgress(goal, today).status]),
  ).toEqual([
    ['goal-trip', 'active'],
    ['goal-reserve', 'active'],
    ['goal-washer', 'reached'],
    ['goal-camera', 'late'],
  ])
  const surplus = store.closings.find(({ month }) => month === '2026-10')
    ?.summary.surplusCents
  expect(
    store.goals
      .flatMap(({ contributions }) => contributions)
      .find(({ fromClosingMonth }) => fromClosingMonth === '2026-10')
      ?.amountCents,
  ).toBe(surplus)
})

test('one invite waits for an answer and one expired', () => {
  expect(store.invites.map((invite) => inviteStatus(invite, today))).toEqual([
    'pending',
    'expired',
  ])
})
