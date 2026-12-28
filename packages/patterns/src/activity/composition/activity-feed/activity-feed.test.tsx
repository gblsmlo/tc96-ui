import { afterEach, expect, mock, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const {
  cleanup,
  fireEvent,
  render: mount,
  screen,
  waitFor,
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

test('the header menu groups the entries by person, dated, and keeps the filters', () => {
  const rafael = {
    id: 'rafael',
    kind: 'person',
    label: 'Rafael Souza',
  } as const
  const onValueChange = mock()
  const { container } = mount(
    <ActivityFeed
      defaultValue={{ filters: { kind: ['action', 'comment'] } }}
      entries={[
        entries[0],
        { ...entries[1], actor: rafael, id: 'other' },
        entries[1],
      ]}
      locale="pt-BR"
      now={now}
      onValueChange={onValueChange}
      schema={{
        ...schema,
        groupBy: {
          default: 'day',
          label: 'Agrupar por',
          options: [
            { label: 'Dia', value: 'day' },
            { label: 'Pessoa', value: 'actor' },
            { label: 'Nenhum', value: 'none' },
          ],
        },
      }}
      timeZone={timeZone}
    />,
  )
  const groups = () =>
    [...container.querySelectorAll('ol')].map((list) => [
      list.getAttribute('aria-label'),
      list.children.length,
    ])
  expect(groups()).toEqual([
    ['Hoje', 1],
    ['Ontem', 2],
  ])

  fireEvent.click(screen.getByRole('button', { name: 'Filtrar (2)' }))
  fireEvent.click(screen.getByRole('menuitem', { name: /^Agrupar por/ }))
  fireEvent.click(screen.getByRole('menuitemradio', { name: 'Pessoa' }))

  expect(onValueChange).toHaveBeenCalledWith({
    filters: { kind: ['action', 'comment'] },
    groupBy: 'actor',
  })
  expect(groups()).toEqual([
    ['Marina Alves', 2],
    ['Rafael Souza', 1],
  ])
  expect(times(container)[1]).toContain('5')

  const none = screen.getByRole('menuitemradio', { name: 'Nenhum' })
  expect(screen.getAllByRole('menuitemradio')[0]).toBe(none)
  fireEvent.click(none)
  expect(onValueChange).toHaveBeenLastCalledWith({
    filters: { kind: ['action', 'comment'] },
    groupBy: 'none',
  })
  expect(groups()).toEqual([[null, 3]])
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

test('the commands of an entry are one menu, in the header of a comment card', async () => {
  const onEntryAction = mock()
  const feed = (commentVariant: 'card' | 'plain') => (
    <ActivityFeed
      commentVariant={commentVariant}
      entries={entries.slice(0, 1)}
      entryActions={() => [{ id: 'reply', label: 'Responder' }]}
      locale="pt-BR"
      now={now}
      onEntryAction={onEntryAction}
      schema={{
        ...schema,
        labels: { ...schema.labels, entryActions: 'Ações' },
      }}
    />
  )
  const name = 'Ações: Marina Alves comentou'
  expect(
    render(feed('plain')).querySelector(`article [aria-label="${name}"]`),
  ).toBeNull()
  expect(
    render(feed('card')).querySelector(`article [aria-label="${name}"]`),
  ).not.toBeNull()

  mount(feed('plain'))
  const trigger = screen.getByRole('button', { name })
  fireEvent.click(trigger)
  fireEvent.click(screen.getByRole('menuitem', { name: 'Responder' }))
  await waitFor(() =>
    expect(onEntryAction).toHaveBeenCalledWith(entries[0], 'reply', {
      trigger,
      value: undefined,
    }),
  )
})

test('a person shows an avatar in place of the icon frame', () => {
  const leading = render(
    <ActivityFeed
      entries={entries.slice(0, 1)}
      locale="pt-BR"
      now={now}
      schema={schema}
    />,
  ).querySelector('[data-slot="activity-item-leading"]')
  expect(leading?.querySelector('[data-slot="icon-frame"]')).toBeNull()
  expect(
    leading?.querySelector('[data-slot="avatar"]')?.getAttribute('data-size'),
  ).toBe('sm')
  expect(leading?.textContent).toBe('MA')
})

test('a connector shows its brand in the frame, and its icon without one', () => {
  const frameOf = (brands?: { gmail: { svg: string } }) =>
    render(
      <ActivityFeed
        brands={brands}
        entries={[
          {
            at: today,
            connector: 'gmail',
            id: 'mail',
            kind: 'connector',
            state: 'sent',
            verb: 'enviou',
          },
        ]}
        locale="pt-BR"
        now={now}
        schema={schema}
      />,
    ).querySelector('[data-slot="icon-frame"]')

  const branded = frameOf({ gmail: { svg: '<svg/>' } })
  expect(branded?.getAttribute('data-shape')).toBe('rounded')
  expect(branded?.querySelector('img')?.src).toContain('data:image/svg+xml')
  expect(frameOf()?.querySelector('svg')).not.toBeNull()
})

test('a connector shows its body under the state, and nothing without one', () => {
  const bodyOf = (body?: string) =>
    render(
      <ActivityFeed
        entries={[
          {
            at: today,
            body,
            connector: 'gmail',
            id: 'mail',
            kind: 'connector',
            state: 'sent',
            verb: 'enviou',
          },
        ]}
        locale="pt-BR"
        now={now}
        schema={schema}
      />,
    ).querySelector('[data-slot="activity-connector-body"]')

  expect(bodyOf('Vistos.\n\nIntimem-se.')?.textContent).toBe(
    'Vistos.\n\nIntimem-se.',
  )
  expect(bodyOf()).toBeNull()
})

const unreadSchema = defineActivity({
  ...schema,
  labels: {
    ...schema.labels,
    entryActions: 'Ações',
    markEntryRead: 'Marcar como lida',
    markRead: 'Marcar todas como lidas',
    sending: 'Enviando…',
    unreadCount: { one: '{count} nova', other: '{count} novas' },
    updates: '{count} atualizações de {actors}',
  },
})

test('the count of what is new sits beside the title, and the days stay', () => {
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

  expect(
    [...container.querySelectorAll('ol')].map((day) =>
      day.getAttribute('aria-label'),
    ),
  ).toEqual(['Hoje', 'Ontem'])
  expect(
    screen.getByRole('heading', { name: 'Atividade' }).nextElementSibling
      ?.textContent,
  ).toBe('2 novas')
  fireEvent.click(screen.getByRole('button', { name: 'Filtrar' }))
  expect(
    screen
      .getAllByRole('menuitem')
      .slice(-2)
      .map((item) => item.textContent),
  ).toEqual(['Marcar todas como lidas', 'Limpar filtros'])
  fireEvent.click(
    screen.getByRole('menuitem', { name: 'Marcar todas como lidas' }),
  )
  expect(onMarkRead).toHaveBeenCalledTimes(1)
})

test('with nothing new the command that marks all as read is disabled', () => {
  mount(
    <ActivityFeed
      entries={entries}
      locale="pt-BR"
      now={now}
      onMarkRead={mock()}
      schema={unreadSchema}
      seenAt={now.toISOString()}
    />,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Filtrar' }))
  expect(
    screen
      .getByRole('menuitem', { name: 'Marcar todas como lidas' })
      .getAttribute('aria-disabled'),
  ).toBe('true')
})

test('a new entry is marked as read from its menu and stays in place', async () => {
  const onMarkEntryRead = mock()
  const feed = (readIds: readonly string[]) => (
    <ActivityFeed
      defaultValue={{ filters: {}, groupBy: 'none' }}
      entries={entries}
      locale="pt-BR"
      now={now}
      onMarkEntryRead={onMarkEntryRead}
      readIds={readIds}
      schema={unreadSchema}
      seenAt="2026-12-05T20:00:00.000Z"
      timeZone={timeZone}
    />
  )
  const { container, rerender } = mount(feed([]))
  const name = 'Ações: Marina Alves comentou'
  fireEvent.click(screen.getByRole('button', { name }))
  fireEvent.click(screen.getByRole('menuitem', { name: 'Marcar como lida' }))
  await waitFor(() => expect(onMarkEntryRead).toHaveBeenCalledWith(entries[0]))
  expect(document.activeElement).toBe(
    screen.getByRole('region', { name: 'Atividade' }),
  )

  rerender(feed(['comment']))
  expect(screen.queryByRole('button', { name })).toBeNull()
  expect(screen.getByText('1 nova')).toBeDefined()
  expect(
    [...container.querySelectorAll('ol')].map((list) => list.children.length),
  ).toEqual([2])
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
