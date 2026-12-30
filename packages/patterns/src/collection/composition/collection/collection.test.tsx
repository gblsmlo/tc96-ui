import { afterEach, describe, expect, mock, test } from 'bun:test'
import type { ReactNode } from 'react'
import type { CollectionDefinition } from '../../types/definition'
import type { CollectionProps } from '../../types/parts'

await import('../../test/dom')

const { act, cleanup, fireEvent, render, screen, waitFor, within } =
  await import('@testing-library/react')
const {
  Collection,
  collectionType,
  defineCollection,
  defineCollectionParts,
  initialCollectionState,
} = await import('../../index')

afterEach(cleanup)

interface Task {
  readonly amount: number
  readonly area: 'legal' | 'sales'
  readonly done: boolean
  readonly id: string
  readonly openable: boolean
  readonly subtasks?: readonly Task[]
  readonly title: string
}

const tasks: readonly Task[] = [
  {
    amount: 10,
    area: 'legal',
    done: false,
    id: 't1',
    openable: true,
    subtasks: [
      {
        amount: 0,
        area: 'legal',
        done: true,
        id: 't1-1',
        openable: true,
        title: 'Review the text',
      },
    ],
    title: 'Launch the site',
  },
  {
    amount: 20,
    area: 'sales',
    done: true,
    id: 't2',
    openable: false,
    title: 'Close the budget',
  },
  {
    amount: 5,
    area: 'legal',
    done: false,
    id: 't3',
    openable: true,
    title: 'Sign the contract',
  },
]

const base = {
  columns: [{ id: 'title' }, { id: 'amount' }],
  key: 'tasks',
  labels: { columns: { amount: 'Amount', title: 'Task' } },
  layouts: { datatable: true },
  record: {
    key: 'id',
    label: 'title',
    openWhen: { openable: true },
    type: collectionType<Task>(),
  },
  texts: { title: 'Tasks' },
} as const

const cells = {
  amount: ({ record }: { record: Task }) => String(record.amount),
  title: ({ record }: { record: Task }) => record.title,
}

const plain = defineCollection(base)
const plainParts = defineCollectionParts(plain, { cells })

type AnyProps = Omit<
  Partial<CollectionProps<CollectionDefinition>>,
  'definition' | 'parts'
> & { definition?: unknown; parts?: unknown; [prop: string]: unknown }

const Loose = Collection as unknown as (props: AnyProps) => ReactNode

const slot = (name: string) => document.querySelector(`[data-slot="${name}"]`)

const draw = async (props: AnyProps = {}) => {
  await act(async () => {
    render(
      <Loose
        definition={plain}
        onAction={() => undefined}
        parts={plainParts}
        records={tasks}
        {...props}
      />,
    )
  })
  await waitFor(() => expect(slot('collection-layout-fallback')).toBeNull())
}

const press = (element: HTMLElement) =>
  act(async () => {
    fireEvent.click(element)
  })

const openMenu = async (name: RegExp | string) => {
  await press(screen.getByRole('button', { name }))
  return within(await screen.findByRole('menu'))
}

const openSubmenu = async (name: RegExp) => {
  await press(screen.getByRole('menuitem', { name }))
  await waitFor(() => expect(screen.getAllByRole('menu')).toHaveLength(2))
  return screen.getAllByRole('menu').at(-1) as HTMLElement
}

describe('records', () => {
  test('a record opens only when openWhen allows it and there is a handler', async () => {
    await draw()
    const open = () => screen.queryAllByRole('button', { name: /^Open / })
    expect(open().map((item) => item.getAttribute('aria-label'))).toEqual([
      'Open Launch the site',
      'Open Sign the contract',
    ])
    cleanup()

    await draw({ onAction: undefined })
    expect(screen.getAllByRole('row').length).toBeGreaterThan(tasks.length)
    expect(open()).toHaveLength(0)
  })

  test('cells and slots receive the labels of the definition', async () => {
    const parts = defineCollectionParts(plain, {
      cells: {
        ...cells,
        amount: ({ labels, record }) =>
          `${labels.columns.amount}: ${record.amount}`,
      },
      slots: { toolbarLeft: ({ labels }) => `By ${labels.columns.title}` },
    })
    await draw({ parts })

    for (const { amount } of tasks) {
      expect(screen.getByText(`Amount: ${amount}`)).not.toBeNull()
    }
    expect(screen.getByText('By Task')).not.toBeNull()
  })
})

describe('states', () => {
  test('pending without records shows a busy table with loading rows', async () => {
    await draw({ pending: true, records: [] })

    expect(screen.getByRole('table').getAttribute('aria-busy')).toBe('true')
    expect(screen.queryByRole('alert')).toBeNull()
  })

  test('an empty collection and a filtered one have their own message', async () => {
    await draw({ records: [] })
    const empty = document.body.textContent
    cleanup()
    await draw({ filtered: true, records: [] })

    expect(empty).toContain('No records')
    expect(document.body.textContent).not.toBe(empty)
  })

  test.each([[[]], [tasks]])(
    'an error wins over pending, and keeps the toolbar',
    async (records) => {
      await draw({ error: true, pending: true, records })

      expect(screen.getByRole('alert')).not.toBeNull()
      expect(screen.queryByRole('table')).toBeNull()
      expect(screen.getByRole('toolbar')).not.toBeNull()
    },
  )

  test('while pending the create control is disabled and slots know it', async () => {
    const definition = defineCollection({ ...base, create: {} })
    const parts = defineCollectionParts(definition, {
      cells,
      slots: { toolbarEnd: ({ pending }) => (pending ? 'Waiting' : 'Ready') },
    })
    await draw({ definition, parts, pending: true })

    expect(
      screen.getByRole('button', { name: 'New' }).getAttribute('aria-disabled'),
    ).toBe('true')
    expect(screen.getByText('Waiting')).not.toBeNull()
  })
})

describe('reorder', () => {
  const definition = defineCollection({
    ...base,
    labels: { ...base.labels, sorts: { title: 'Task' } },
    reorder: true,
    sorts: ['title'],
  })
  const parts = defineCollectionParts(definition, { cells })
  const handles = () =>
    screen
      .getAllByRole('button', { name: /^Drag to reorder / })
      .map((handle) => (handle as HTMLButtonElement).disabled)

  test('the handles work only unsorted and with a handler', async () => {
    await draw({ definition, parts })
    await waitFor(() => expect(handles()).toEqual([false, false, false]))
    cleanup()

    await draw({
      defaultState: { sort: { direction: 'asc', id: 'title' } },
      definition,
      parts,
    })
    await waitFor(() => expect(handles()).toEqual([true, true, true]))
    cleanup()

    await draw({ definition, onAction: undefined, parts })
    await waitFor(() => expect(handles()).toEqual([true, true, true]))
  })
})

describe('groups', () => {
  const definition = defineCollection({
    ...base,
    defaults: { groupBy: 'area' },
    groupings: { area: { field: 'area', options: ['legal', 'sales'] } },
    labels: { ...base.labels, groupings: { area: 'Area' } },
  })
  const parts = defineCollectionParts(definition, {
    cells,
    slots: {
      tableGroup: ({ column, group }) =>
        column === 'amount'
          ? `Total ${group.value}: ${group.records.reduce((sum, { amount }) => sum + amount, 0)}`
          : null,
    },
  })

  test('the group row draws the tableGroup slot in its column', async () => {
    const records = [...tasks].sort((a, b) => a.area.localeCompare(b.area))
    await draw({ definition, parts, records })

    const rows = [
      ...document.querySelectorAll('[data-slot="data-table-group-row"]'),
    ]
    expect(
      rows.map(
        (row) => row.querySelector('[data-column-id="amount"]')?.textContent,
      ),
    ).toEqual(['Total legal: 15', 'Total sales: 20'])
  })
})

describe('actions and slots', () => {
  const definition = defineCollection({
    ...base,
    actions: { pin: { on: 'selection' } },
    labels: { ...base.labels, actions: { pin: 'Pin' } },
    layouts: { datatable: true, gallery: true },
    record: { ...base.record, stickyWhen: { done: true } },
    selection: true,
  })
  const parts = defineCollectionParts(definition, {
    cells,
    records: { gallery: ({ record }) => <article>{record.title}</article> },
    slots: {
      beforeRecords: ({ state }) =>
        state.layout === 'gallery' ? <aside>Pinned</aside> : null,
    },
  })

  test('actions of the selection alone draw no row menu', async () => {
    await draw({ definition, parts })

    expect(screen.queryByRole('button', { name: /^Actions/ })).toBeNull()
    expect(screen.getAllByRole('columnheader')).toHaveLength(3)
  })

  test('sticky rows are of the table, and a slot reads the layout', async () => {
    await draw({ definition, parts })
    await waitFor(() =>
      expect(slot('data-table-sticky-rows')?.textContent).toContain(
        'Close the budget',
      ),
    )
    expect(screen.queryByText('Pinned')).toBeNull()
    cleanup()

    await draw({ defaultState: { layout: 'gallery' }, definition, parts })
    await waitFor(() => expect(slot('gallery-view')).not.toBeNull())
    expect(screen.getByText('Pinned')).not.toBeNull()
    expect(slot('data-table-sticky-rows')).toBeNull()
  })

  test('the gallery takes its columns and its skeleton from the definition, three columns without them', async () => {
    await draw({ defaultState: { layout: 'gallery' }, definition, parts })
    await waitFor(() =>
      expect(slot('gallery-view')?.getAttribute('data-columns')).toBe('3'),
    )
    cleanup()

    await draw({
      defaultState: { layout: 'gallery' },
      definition: {
        ...definition,
        layouts: { datatable: true, gallery: { columns: 4 } },
      },
      parts,
    })
    await waitFor(() =>
      expect(slot('gallery-view')?.getAttribute('data-columns')).toBe('4'),
    )
    cleanup()

    await draw({
      defaultState: { layout: 'gallery' },
      definition: {
        ...definition,
        layouts: {
          datatable: true,
          gallery: { columns: 4, loading: { density: 'compact' } },
        },
      },
      parts,
      pending: true,
      records: [],
    })
    await waitFor(() => expect(slot('gallery-view')).not.toBeNull())
    const skeletons = slot('gallery-view')?.querySelectorAll('output') ?? []
    expect(
      [...skeletons].map((skeleton) => skeleton.getAttribute('data-density')),
    ).toEqual(Array(12).fill('compact'))
  })
})

describe('display menu', () => {
  const definition = defineCollection({
    ...base,
    filters: { area: { multiple: true, options: 'areas' } },
    labels: {
      ...base.labels,
      filters: { area: 'Area' },
      sorts: { title: 'Task' },
    },
    sorts: ['title'],
  })
  const parts = defineCollectionParts(definition, { cells })
  const catalogs = { areas: [{ id: 'legal', label: 'Legal' }] }

  test('one layout offers no layout, and clear waits for a filter', async () => {
    await draw({ catalogs, definition, parts })
    const menu = await openMenu(/^Display/)

    expect(menu.queryByRole('menuitemradio')).toBeNull()
    expect(
      menu
        .getByRole('menuitem', { name: 'Clear filters' })
        .getAttribute('aria-disabled'),
    ).toBe('true')
    cleanup()

    await draw({
      catalogs,
      defaultState: { filters: { area: ['legal'] } },
      definition,
      parts,
    })
    expect(
      (await openMenu(/^Display/))
        .getByRole('menuitem', { name: 'Clear filters' })
        .getAttribute('aria-disabled'),
    ).not.toBe('true')
  })

  test('a filter whose catalog loads is busy and offers no option', async () => {
    await draw({
      catalogs: {},
      catalogsLoading: { areas: true },
      definition,
      parts,
    })
    await openMenu(/^Display/)
    const options = await openSubmenu(/^Area/)

    expect(options.getAttribute('aria-busy')).toBe('true')
    expect(options.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(3)
  })
})

describe('saved views', () => {
  const scoped = defineCollection({
    ...base,
    labels: { ...base.labels, views: { all: 'All', late: 'Late' } },
    views: { all: true, items: ['late'] },
  })
  const saved = defineCollection({
    ...scoped,
    views: { all: true, items: ['late'], saved: true },
  })
  const savedViews = [{ id: 'mine', label: 'My week' }]
  const openViews = async () => {
    await press(screen.getByRole('button', { name: /^All/ }))
    return within(await screen.findByRole('dialog'))
  }

  test('saved views and create show only when the definition saves them', async () => {
    await draw({
      definition: scoped,
      parts: defineCollectionParts(scoped, { cells }),
      savedViews,
    })
    let views = await openViews()
    expect(views.getByRole('button', { name: /^Late/ })).not.toBeNull()
    expect(views.queryByText('My week')).toBeNull()
    const buttons = views.getAllByRole('button').length
    cleanup()

    await draw({
      definition: saved,
      parts: defineCollectionParts(saved, { cells }),
      savedViews,
    })
    views = await openViews()
    expect(views.getByText('My week')).not.toBeNull()
    expect(views.getAllByRole('button').length).toBeGreaterThan(buttons + 1)
  })
})

describe('save preference', () => {
  const definition = defineCollection({
    ...base,
    labels: {
      ...base.labels,
      sorts: { title: 'Title' },
      views: { all: 'All', late: 'Late' },
    },
    savePreference: true,
    sorts: ['title'],
    views: { all: true, items: ['late'] },
  })
  const parts = defineCollectionParts(definition, { cells })
  const isDisabled = async (name: string, props: AnyProps) => {
    await draw({ definition, parts, ...props })
    const item = (await openMenu(/^Display/)).getByRole('menuitem', { name })
    const disabled = item.getAttribute('aria-disabled') === 'true'
    cleanup()
    return disabled
  }

  test('a view alone can be saved, and has nothing to reset', async () => {
    const late = { defaultState: { view: 'late' } }

    expect(await isDisabled('Save preference', {})).toBe(true)
    expect(await isDisabled('Save preference', late)).toBe(false)
    expect(await isDisabled('Reset', late)).toBe(true)
  })

  test('what the consumer knows is stored decides over the defaults', async () => {
    expect(
      await isDisabled('Save preference', { preferenceModified: true }),
    ).toBe(false)
    expect(
      await isDisabled('Save preference', {
        defaultState: { view: 'late' },
        preferenceModified: false,
      }),
    ).toBe(true)
  })
})

describe('layout switch', () => {
  test('the table never takes the grouping of the kanban that is about to replace it', async () => {
    const definition = defineCollection({
      ...base,
      groupings: { area: { field: 'area', options: ['legal', 'sales'] } },
      labels: { ...base.labels, groupings: { area: 'Area' } },
      layouts: { datatable: true, kanban: { groupBy: 'area' } },
    })
    const drawnTableGroupings: (string | null)[] = []
    const parts = defineCollectionParts(definition, {
      cells,
      records: { kanban: ({ record }) => <article>{record.title}</article> },
      slots: {
        tableGroup: ({ group }) => {
          drawnTableGroupings.push(group.groupBy)
          return null
        },
      },
    })
    const stateOf = (layout: 'datatable' | 'kanban') => ({
      ...initialCollectionState(definition),
      groupBy: layout === 'kanban' ? 'area' : null,
      layout,
    })
    const screenOf = (layout: 'datatable' | 'kanban') => (
      <Loose
        definition={definition}
        onAction={() => undefined}
        onStateChange={() => undefined}
        parts={parts}
        records={tasks}
        state={stateOf(layout) as never}
      />
    )
    const { rerender } = render(screenOf('datatable'))
    await waitFor(() => expect(slot('collection-layout-fallback')).toBeNull())
    await act(async () => rerender(screenOf('kanban')))
    await waitFor(() => expect(slot('kanban-column')).not.toBeNull())
    expect(drawnTableGroupings).toEqual([])
  })
})

describe('kanban fields', () => {
  test('a column with an icon draws it beside the label of its field', async () => {
    const definition = defineCollection({
      ...base,
      columns: [
        { id: 'title' },
        { icon: 'coin', id: 'amount' },
        { id: 'state' },
      ],
      groupings: { area: { field: 'area', options: ['legal', 'sales'] } },
      labels: {
        columns: { ...base.labels.columns, state: 'State' },
        groupings: { area: 'Area' },
      },
      layouts: { kanban: { groupBy: 'area' } },
    })
    const parts = defineCollectionParts(definition, {
      cells: { ...cells, state: ({ record }) => String(record.done) },
      icons: { coin: () => <svg data-icon="coin" /> },
      records: { kanban: ({ fields }) => <article>{fields}</article> },
    })
    await draw({ definition, parts, records: tasks.slice(0, 1) })
    await waitFor(() => expect(slot('kanban-card-field-label')).not.toBeNull())
    const labels = [
      ...document.querySelectorAll('[data-slot="kanban-card-field-label"]'),
    ].slice(0, 2)
    expect(
      labels.map((label) => [
        label.textContent,
        label.querySelectorAll('[data-icon="coin"]').length,
      ]),
    ).toEqual([
      ['Amount', 1],
      ['State', 0],
    ])
  })
})

describe('sub-records', () => {
  const definition = defineCollection({
    ...base,
    groupings: { area: { field: 'area', options: ['legal', 'sales'] } },
    labels: { ...base.labels, groupings: { area: 'Area' } },
    layouts: { datatable: true, kanban: { groupBy: 'area' } },
    record: {
      ...base.record,
      subRecords: { completed: 'done', field: 'subtasks', hideable: true },
    },
  })
  const parts = defineCollectionParts(definition, {
    cells,
    records: {
      kanban: ({ record, subRecords }) => (
        <article>
          {record.title}
          {subRecords}
        </article>
      ),
    },
  })

  test('showSubRecords false takes them from the kanban card', async () => {
    await draw({ defaultState: { layout: 'kanban' }, definition, parts })
    await waitFor(() =>
      expect(screen.queryAllByText('1/1')).not.toHaveLength(0),
    )
    cleanup()

    await draw({
      defaultState: { layout: 'kanban', showSubRecords: false },
      definition,
      parts,
    })
    await waitFor(() =>
      expect(screen.queryAllByText('Launch the site')).not.toHaveLength(0),
    )
    expect(screen.queryAllByText('1/1')).toHaveLength(0)
  })
})

describe('focus in a table cell', () => {
  const definition = defineCollection({
    ...base,
    actions: { archive: { on: 'row' } },
    labels: { ...base.labels, actions: { archive: 'Archive' } },
    layouts: { datagrid: true, datatable: true },
    record: { ...base.record, favorite: { field: 'done' } },
  })
  const starCells = {
    ...cells,
    title: ({
      catalogs,
      marks,
      options,
      record,
    }: {
      catalogs: { readonly note: string }
      marks: ReactNode
      options: { readonly mark: string }
      record: Task
    }) => (
      <>
        <button aria-label={`Star ${record.id}`} type="button">
          {`${record.title} ${options.mark} ${catalogs.note}`}
        </button>
        {marks}
      </>
    ),
  }

  test.each(['datatable', 'datagrid'])(
    'in the %s, what a save reloads leaves the focus on the control and draws the new values',
    async (layout) => {
      const collectionOf = (
        records: readonly Task[],
        mark: string,
        note: string,
      ) => (
        <Loose
          actionState={() => undefined}
          catalogs={{ note }}
          defaultState={{ layout }}
          definition={definition}
          onAction={() => undefined}
          parts={{ cells: starCells, options: { mark } }}
          records={records}
        />
      )
      const { rerender } = render(collectionOf(tasks, 'one', 'before'))
      const star = await screen.findByRole('button', { name: 'Star t1' })
      const menu = screen.getByRole('button', {
        name: /^Actions.*Launch the site/,
      })
      const save = (records: readonly Task[], mark: string, note: string) =>
        act(async () => rerender(collectionOf(records, mark, note)))

      act(() => star.focus())
      await save(tasks, 'two', 'after')
      expect(star.textContent).toBe('Launch the site two after')
      expect(document.activeElement).toBe(star)

      const renamed = tasks.map((task) => ({ ...task, title: 'Renamed' }))
      await save(renamed, 'two', 'reloaded')
      expect(star.textContent).toBe('Renamed two reloaded')
      expect(document.activeElement).toBe(star)

      act(() => menu.focus())
      await save(tasks, 'three', 'again')
      expect(menu.getAttribute('aria-label')).toMatch(/Launch the site/)
      expect(document.activeElement).toBe(menu)

      const favorite = star.parentElement?.querySelector(
        '[data-slot="collection-favorite-mark"] button',
      ) as HTMLElement
      act(() => favorite.focus())
      await save(
        tasks.map((task) => ({ ...task, done: true })),
        'three',
        'again',
      )
      expect(favorite.getAttribute('aria-pressed')).toBe('true')
      expect(document.activeElement).toBe(favorite)
    },
  )
})

describe('list header', () => {
  const sortable = defineCollection({
    ...base,
    columns: [
      { id: 'title', sort: 'title' },
      { id: 'amount', sort: 'amount' },
    ],
    defaults: { sort: { direction: 'desc', id: 'amount' } },
    labels: {
      columns: base.labels.columns,
      sorts: { amount: 'Amount', title: 'Task' },
    },
    layouts: { list: { fields: [{ id: 'amount' }] } },
    sorts: ['title', 'amount'],
  })
  const parts = defineCollectionParts(sortable, {
    cells,
    records: { list: ({ title }) => <p>{title}</p> },
  })

  test('a column with a sort draws the button of the tables', async () => {
    const onStateChange = mock()
    await draw({ definition: sortable, onStateChange, parts })
    const header = within(slot('data-list-header') as HTMLElement)

    expect(header.getByRole('button', { name: 'Amount' }).dataset.sorted).toBe(
      'desc',
    )
    await press(header.getByRole('button', { name: 'Task' }))
    expect(onStateChange.mock.calls[0]?.[1]).toEqual({
      sort: { direction: 'asc', id: 'title' },
      type: 'sort',
    })
  })
})
