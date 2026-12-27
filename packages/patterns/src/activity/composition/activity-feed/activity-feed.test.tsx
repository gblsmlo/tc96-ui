import { afterEach, expect, mock, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const {
  cleanup,
  fireEvent,
  render: mount,
  screen,
} = await import('@testing-library/react')
const { renderToString } = await import('react-dom/server')
const { defineActivity } = await import('../../lib/activity-schema')
const { ActivityGroup } = await import('../activity-group/activity-group')
const { ActivityItem } = await import('../activity-item/activity-item')
const { ActivityTime } = await import('../activity-time/activity-time')
const { ActivityFeed } = await import('./activity-feed')

afterEach(cleanup)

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

const unreadSchema = defineActivity({
  ...schema,
  labels: {
    ...schema.labels,
    markRead: 'Marcar como lidas',
    sending: 'Enviando…',
    unread: 'Novas',
    unreadCount: { one: '{count} nova', other: '{count} novas' },
    updates: '{count} atualizações de {actors}',
  },
})

test('what is new has its own group, dated, and its count sits beside the title', () => {
  const onMarkRead = mock()
  const { container } = mount(
    <ActivityFeed
      entries={entries}
      locale="pt-BR"
      now={now}
      onMarkRead={onMarkRead}
      schema={unreadSchema}
      seenAt="2026-12-05T20:00:00.000Z"
      timeZone={timeZone}
    />,
  )

  expect(screen.getByRole('list', { name: 'Novas' }).children).toHaveLength(2)
  expect(times(container)[1]).toMatch(/5 de dez.*18:20/)
  expect(
    screen.getByRole('heading', { name: 'Atividade' }).nextElementSibling
      ?.textContent,
  ).toBe('2 novas')
  expect(
    screen
      .getAllByRole('button')
      .map((button) => button.getAttribute('aria-label') ?? button.textContent),
  ).toEqual(['Marcar como lidas', 'Filtrar'])

  fireEvent.click(screen.getByRole('button', { name: 'Marcar como lidas' }))
  expect(onMarkRead).toHaveBeenCalledTimes(1)
  expect(document.activeElement).toBe(
    screen.getByRole('region', { name: 'Atividade' }),
  )
})

test('the updates in a row open in place from one line', () => {
  mount(
    <ActivityFeed
      entries={[
        { ...entries[1], id: 'first' },
        { ...entries[1], id: 'second' },
      ]}
      foldUpdates
      locale="pt-BR"
      now={now}
      schema={unreadSchema}
      timeZone={timeZone}
    />,
  )

  const line = screen.getByRole('button', {
    name: '2 atualizações de Marina Alves',
  })
  expect(line.getAttribute('aria-expanded')).toBe('false')
  expect(screen.queryByText('criou')).toBeNull()

  fireEvent.click(line)
  expect(line.getAttribute('aria-expanded')).toBe('true')
  expect(screen.getAllByText('criou')).toHaveLength(2)
})

test('a comment on its way says so, and its thread takes the row of an answer', () => {
  const root = render(
    <ActivityFeed
      entries={[{ ...entries[0], pending: true }]}
      locale="pt-BR"
      now={now}
      renderReply={() => <ActivityItem kind="comment">Resposta</ActivityItem>}
      schema={unreadSchema}
    />,
  )

  expect(root.querySelector('article')?.textContent).toContain('Enviando…')
  expect(root.querySelector('time')).toBeNull()
  expect(
    root.querySelector('[data-slot="activity-replies"]')?.textContent,
  ).toBe('Resposta')
})

test('a collapsible feed closes from its title and keeps what was written', () => {
  mount(
    <ActivityFeed
      collapsible
      composer={<input aria-label="Comentário" />}
      entries={entries}
      locale="pt-BR"
      now={now}
      schema={schema}
      timeZone={timeZone}
    />,
  )

  const title = screen.getByRole('button', { name: 'Atividade' })
  expect(title.firstElementChild?.tagName.toLowerCase()).toBe('svg')
  expect(title.getAttribute('aria-expanded')).toBe('true')
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Oi' } })

  fireEvent.click(title)
  expect(title.getAttribute('aria-expanded')).toBe('false')
  expect(screen.getByRole('button', { name: 'Filtrar' })).toBeDefined()

  fireEvent.click(title)
  expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('Oi')
})
