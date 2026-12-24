import { expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { renderToString } = await import('react-dom/server')
const { defineActivity } = await import('../../lib/activity-schema')
const { ActivityGroup } = await import('../activity-group/activity-group')
const { ActivityItem } = await import('../activity-item/activity-item')
const { ActivityTime } = await import('../activity-time/activity-time')
const { ActivityFeed } = await import('./activity-feed')

const now = new Date('2026-12-06T18:00:00.000Z')
const today = '2026-12-06T17:48:00.000Z'
const yesterday = '2026-12-05T21:20:00.000Z'
const timeZone = 'America/Sao_Paulo'

const schema = defineActivity({
  version: 1,
  labels: {
    title: 'Atividade',
    filter: 'Filtrar',
    clearFilters: 'Limpar filtros',
    commented: 'comentou',
    empty: 'Nenhuma atividade',
    kind: { action: 'Ações', comment: 'Comentários', connector: 'Conectores' },
  },
  connectors: [{ id: 'gmail', label: 'Gmail', icon: 'email' }],
  connectorStates: [{ id: 'sent', label: 'Enviado', category: 'done' }],
  filters: [{ id: 'kind', label: 'Tipo', allLabel: 'Todos' }],
})

const marina = { id: 'marina', kind: 'person', label: 'Marina Alves' } as const

const entries = [
  { actor: marina, at: today, body: 'Pronto.', id: 'comment', kind: 'comment' },
  { actor: marina, at: yesterday, id: 'made', kind: 'action', verb: 'criou' },
] as const

const render = (element: ReactElement) => {
  const root = document.createElement('div')
  root.innerHTML = renderToString(element)
  return root
}

const times = (root: Element) =>
  [...root.querySelectorAll('time')].map((time) => time.textContent)

test('names each day and reads the time of another day without the date', () => {
  const root = render(
    <ActivityFeed
      entries={entries}
      locale="pt-BR"
      now={now}
      schema={schema}
      timeZone={timeZone}
    />,
  )

  expect(
    [...root.querySelectorAll('ol')].map((day) =>
      day.getAttribute('aria-label'),
    ),
  ).toEqual(['Hoje', 'Ontem'])
  expect(times(root)).toEqual(['há 12 minutos', '18:20'])
  expect(root.querySelector('time')?.title).toContain('6 de dezembro')
})

test('a group without a label reads the date of another day', () => {
  const root = render(
    <ActivityGroup>
      {[today, yesterday].map((at) => (
        <ActivityItem key={at} kind="action">
          <ActivityTime at={at} locale="pt-BR" now={now} timeZone={timeZone} />
        </ActivityItem>
      ))}
    </ActivityGroup>,
  )

  expect(times(root)[0]).toBe('há 12 minutos')
  expect(times(root)[1]).toMatch(/5 de dez.*18:20/)
})

test('the header actions come before the filter', () => {
  const root = render(
    <ActivityFeed
      actions={<button type="button">Ver tudo</button>}
      entries={[]}
      locale="pt-BR"
      now={now}
      schema={schema}
    />,
  )

  expect(
    [...root.querySelectorAll('button')].map(
      (button) => button.getAttribute('aria-label') ?? button.textContent,
    ),
  ).toEqual(['Ver tudo', 'Filtrar'])
})

test('a comment card holds the actions of its row', () => {
  const actionIn = (commentVariant: 'card' | 'plain') =>
    render(
      <ActivityFeed
        commentVariant={commentVariant}
        entries={entries.slice(0, 1)}
        locale="pt-BR"
        now={now}
        renderTrailing={() => <button type="button">Responder</button>}
        schema={schema}
      />,
    ).querySelector('article button')

  expect(actionIn('card')?.textContent).toBe('Responder')
  expect(actionIn('plain')).toBeNull()
})
