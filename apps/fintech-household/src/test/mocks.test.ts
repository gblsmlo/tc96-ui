import { describe, expect, test } from 'vitest'
import { HttpError, request } from '../api/http.ts'
import type { Person } from '../domain/types.ts'
import {
  refusal,
  requireOpenMonth,
  requireOwner,
  requireWorkspace,
  requireWritable,
} from '../mocks/access.ts'
import { withBudgetNotices } from '../mocks/notify.ts'
import { store } from '../mocks/store.ts'

const signInAs = (personId: Person['id'] | null) => {
  store.session = personId ? { personId, workspaceId: 'ws-casa' } : null
}

/** The answer a handler sends when `resolve` refuses the request. */
async function refusalOf(resolve: () => unknown) {
  try {
    resolve()
  } catch (response) {
    if (!(response instanceof Response)) throw response
    const { message } = (await response.json()) as { message: string }
    return { message, status: response.status }
  }
  return null
}

describe('access', () => {
  test('with no session every request is refused with 401', async () => {
    signInAs(null)
    expect(
      await refusalOf(() => requireWorkspace({ workspaceId: 'ws-casa' })),
    ).toMatchObject({ status: 401 })
  })

  test('the workspace of another person answers 404, as one that does not exist', async () => {
    signInAs('helena')
    const refused = await refusalOf(() =>
      requireWorkspace({ workspaceId: 'ws-caio' }),
    )
    expect(refused).toMatchObject({ status: 404 })
    expect(
      await refusalOf(() => requireWorkspace({ workspaceId: 'nowhere' })),
    ).toEqual(refused)
  })

  test('the month starts on the day of the home or of the person', () => {
    signInAs('helena')
    expect(requireWorkspace({ workspaceId: 'ws-casa' }).startDay).toBe(1)
    expect(requireWorkspace({ workspaceId: 'ws-helena' }).startDay).toBe(5)
  })

  test('AC-2: a viewer reads and does not write; only the owner manages', async () => {
    const casa = { workspaceId: 'ws-casa' }
    signInAs('lucia')
    expect(requireWorkspace(casa).role).toBe('viewer')
    expect(await refusalOf(() => requireWritable(casa))).toEqual({
      message: 'Seu acesso é só de leitura.',
      status: 403,
    })
    signInAs('caio')
    expect(requireWritable(casa).role).toBe('member')
    expect(await refusalOf(requireOwner)).toMatchObject({ status: 403 })
    signInAs('helena')
    expect(requireOwner().role).toBe('owner')
  })

  test('AC-14: a day of a closed month is refused, whatever the other days are', async () => {
    signInAs('helena')
    const casa = requireWorkspace({ workspaceId: 'ws-casa' })
    expect(
      await refusalOf(() => requireOpenMonth(casa, '2026-12-10', '2026-10-31')),
    ).toEqual({
      message:
        'Outubro de 2026 está fechado. Reabra o mês para mudar as transações dele.',
      status: 409,
    })
    expect(await refusalOf(() => requireOpenMonth(casa, '2026-11-01'))).toBe(
      null,
    )
    const own = requireWorkspace({ workspaceId: 'ws-helena' })
    expect(await refusalOf(() => requireOpenMonth(own, '2026-10-10'))).toBe(
      null,
    )
  })
})

describe('AC-17: the budget notifications', () => {
  const casa = () => {
    signInAs('helena')
    return requireWorkspace({ workspaceId: 'ws-casa' })
  }
  const spend = (categoryId: string, amountCents: number) => {
    const [model] = store.transactions.filter(({ id }) => id === 'casa-gifts')
    if (!model) throw new Error('no transaction to copy')
    store.transactions.push({
      ...model,
      amountCents,
      categoryId,
      id: crypto.randomUUID(),
    })
  }
  const created = (write: () => void) => {
    const before = store.notifications.length
    withBudgetNotices(casa(), write)
    return store.notifications
      .slice(0, store.notifications.length - before)
      .map(({ event, href, personId, read, workspaceId }) => ({
        event,
        href,
        personId,
        read,
        workspaceId,
      }))
  }

  test('an expense that crosses the limit tells everyone in the home', () => {
    expect(created(() => spend('cat-leisure', 10_000))).toEqual(
      ['helena', 'caio', 'lucia'].map((personId) => ({
        event: 'budget_over',
        href: '/budget?month=2026-12',
        personId,
        read: false,
        workspaceId: 'ws-casa',
      })),
    )
  })

  test('an expense inside the limit, or in a line already over, tells no one', () => {
    expect(created(() => spend('cat-gifts', 100))).toEqual([])
    expect(created(() => spend('cat-market', 100))).toEqual([])
  })

  test('who turned the event off in the app is not told', () => {
    const preferences = store.notificationPreferences.caio
    if (!preferences) throw new Error('no preferences of Caio')
    preferences.budget_over.app = false
    expect(
      created(() => spend('cat-leisure', 10_000)).map(
        ({ personId }) => personId,
      ),
    ).toEqual(['helena', 'lucia'])
  })
})

describe('HttpError', () => {
  test('carries the status and the message of the answer', async () => {
    signInAs(null)
    const error = await request('/api/session').catch(
      (reason: unknown) => reason,
    )
    expect(error).toBeInstanceOf(HttpError)
    expect(error).toMatchObject({
      message: 'Entre na sua conta para continuar.',
      status: 401,
    })
  })

  test('has a text of its own when the answer brings none', () => {
    expect(new HttpError(500).message).toBe(
      'Não foi possível concluir. Tente de novo.',
    )
    expect(refusal(409, 'Já existe.').status).toBe(409)
  })
})
