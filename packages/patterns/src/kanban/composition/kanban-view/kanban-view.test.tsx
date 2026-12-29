import { describe, expect, test } from 'bun:test'

await import('../../test/dom')

class MockResizeObserver {
  disconnect() {}
  observe() {}
  unobserve() {}
}

Object.assign(globalThis, { ResizeObserver: MockResizeObserver })

const { renderToString } = await import('react-dom/server')
const { KanbanCard } =
  await import('../../../kanban-card/components/kanban-card')
const { KanbanView } = await import('./kanban-view')

const drawBoard = (
  props: Partial<Parameters<typeof KanbanView<{ id: string }>>[0]> = {},
) => {
  const root = document.createElement('div')
  root.innerHTML = renderToString(
    <KanbanView
      columns={[
        { cards: [{ id: 'task-1' }], count: 1, id: 'todo', title: 'Todo' },
        { cards: [], count: 0, id: 'done', title: 'Done' },
      ]}
      emptyGroupLabel="No cards"
      getGroupActions={(column) => ({
        addLabel: `Add to ${column.title}`,
        onRecordAdd: () => undefined,
      })}
      getKey={(card) => card.id}
      renderRecord={(card) => <KanbanCard>{card.id}</KanbanCard>}
      {...props}
    />,
  )
  const view = root.querySelector('[data-slot="kanban-view"]')
  const board = view?.querySelector('[data-kanban-board-scroll-area]')
  if (!(view && board)) throw new Error('The view did not draw the board.')
  return {
    columns: [...board.querySelectorAll('[data-slot="kanban-column"]')],
    view,
  }
}

const nameOf = (column: Element) => {
  const region = column.matches('[aria-labelledby]')
    ? column
    : column.querySelector('[aria-labelledby]')
  const id = region?.getAttribute('aria-labelledby')
  return id ? column.querySelector(`[id="${id}"]`)?.textContent : null
}

describe('KanbanView', () => {
  test('server renders both the mobile panel and the desktop board', () => {
    const html = renderToString(
      <KanbanView
        columns={[
          { cards: [{ id: 'task-1' }], count: 1, id: 'todo', title: 'Todo' },
        ]}
        getKey={(card) => card.id}
        renderRecord={(card) => <span>{card.id}</span>}
      />,
    )

    expect(html).toContain('grid min-h-0 flex-1 gap-2 md:hidden')
    expect(html).toContain('data-kanban-board-scroll-area')
    expect(html.match(/data-slot="kanban-column"/g)).toHaveLength(2)
    expect(html.match(/task-1/g)).toHaveLength(2)
  })

  test('names each column by its title', () => {
    expect(drawBoard().columns.map(nameOf)).toEqual(['Todo', 'Done'])
  })

  test('says that a column is empty only where there is no card', () => {
    const [todo, done] = drawBoard().columns

    expect(todo?.textContent).not.toContain('No cards')
    expect(done?.textContent).toContain('No cards')
  })

  test('draws the pinned cards first, in the part that stays at the top', () => {
    const { columns } = drawBoard({
      columns: [
        {
          cards: [{ id: 'task-1' }, { id: 'task-2' }],
          count: 2,
          id: 'todo',
          title: 'Todo',
        },
      ],
      getRecordPinned: ({ id }) => id === 'task-2',
    })
    const [todo] = columns
    const pinned = todo?.querySelector(
      '[data-slot="kanban-column-pinned-cards"]',
    )

    expect(pinned?.textContent).toBe('task-2')
    expect(pinned?.className).toContain('sticky')
    expect(
      [...(todo?.querySelectorAll('[data-kanban-card-container]') ?? [])].map(
        (card) => card.textContent,
      ),
    ).toEqual(['task-2', 'task-1'])
  })

  test('leaves a hidden column out', () => {
    const { columns } = drawBoard({
      columns: [
        { cards: [], count: 0, id: 'todo', title: 'Todo' },
        { cards: [], count: 0, hidden: true, id: 'done', title: 'Done' },
      ],
    })

    expect(columns.map(nameOf)).toEqual(['Todo'])
  })

  test('a collapsed column keeps its name and drops its cards and actions', () => {
    const [open] = drawBoard().columns
    const [collapsed] = drawBoard({ collapsedGroupIds: ['todo'] }).columns

    expect(open?.querySelectorAll('article')).toHaveLength(1)
    expect(open?.querySelector('[aria-label="Add to Todo"]')).not.toBeNull()
    expect(collapsed?.textContent).toContain('Todo')
    expect(collapsed?.querySelectorAll('article')).toHaveLength(0)
    expect(collapsed?.querySelector('[aria-label="Add to Todo"]')).toBeNull()
  })

  test('loading marks the board as busy, disables adding and draws no empty text', () => {
    const { columns, view } = drawBoard({ loading: true })
    const add = columns[0]?.querySelector('[aria-label="Add to Todo"]')

    expect(view.getAttribute('aria-busy')).toBe('true')
    expect(add?.hasAttribute('disabled')).toBe(true)
    expect(view.textContent).not.toContain('No cards')
    expect(drawBoard().view.hasAttribute('aria-busy')).toBe(false)
  })
})
