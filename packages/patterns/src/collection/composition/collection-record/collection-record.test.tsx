import { afterEach, describe, expect, mock, test } from 'bun:test'
import type { ComponentProps } from 'react'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const {
  Collection,
  CollectionGalleryCard,
  CollectionKanbanCard,
  CollectionListRow,
  CollectionTitle,
  collectionType,
  defineCollection,
  defineCollectionParts,
} = await import('../../index')

afterEach(cleanup)

interface Task {
  readonly id: string
  readonly name: string
  readonly locked: boolean
  readonly owner: string
  readonly region: 'north'
}

const records: readonly Task[] = [
  { id: 't1', locked: false, name: 'Open one', owner: 'Ana', region: 'north' },
  { id: 't2', locked: true, name: 'Locked one', owner: 'Rui', region: 'north' },
]

const definition = defineCollection({
  key: 'record-parts',
  record: {
    type: collectionType<Task>(),
    key: 'id',
    label: 'name',
    openWhen: { locked: false },
  },
  layouts: { gallery: true, kanban: { groupBy: 'region' }, list: true },
  columns: [{ id: 'name' }, { id: 'owner' }],
  filters: { region: { options: ['north'] } },
  groupings: { region: { field: 'region', options: ['north'] } },
  selection: true,
  labels: {
    columns: { name: 'Name', owner: 'Owner' },
    filters: { region: 'Region' },
    groupings: { region: 'Region' },
    options: { region: { north: 'North' } },
  },
})

const parts = defineCollectionParts(definition, {
  cells: {
    name: ({ marks, record }) => (
      <CollectionTitle marks={marks} title={record.name} />
    ),
    owner: ({ record }) => record.owner,
  },
  records: {
    gallery: CollectionGalleryCard,
    kanban: CollectionKanbanCard,
    list: CollectionListRow,
  },
})

const draw = async (
  layout: 'gallery' | 'kanban' | 'list',
  props: Partial<ComponentProps<typeof Collection<typeof definition>>> = {},
) => {
  const onAction = mock()
  const onStateChange = mock()
  render(
    <Collection
      defaultState={{ layout }}
      definition={definition}
      locale="en"
      onAction={onAction}
      onStateChange={onStateChange}
      parts={parts}
      records={records}
      {...props}
    />,
  )
  const cardOf = async (name: string) => {
    const [text] = await screen.findAllByText(name)
    const card = text?.closest('article')
    if (!card) throw new Error(`${name} is not in a card or a row.`)
    return card
  }
  return {
    locked: await cardOf('Locked one'),
    onAction,
    onStateChange,
    open: await cardOf('Open one'),
  }
}

describe.each(['gallery', 'kanban', 'list'] as const)('in the %s', (layout) => {
  test('the title opens the record that passes openWhen, and only that one', async () => {
    const { locked, onAction, open } = await draw(layout)

    fireEvent.click(within(open).getByRole('button', { name: 'Open Open one' }))

    expect(onAction.mock.calls).toEqual([[{ id: 't1', type: 'open' }]])
    expect(within(locked).queryByRole('button')).toBeNull()
  })

  test('nothing opens without onAction', async () => {
    const { open } = await draw(layout, { onAction: undefined })

    expect(within(open).queryByRole('button')).toBeNull()
  })
})

test.each(['kanban', 'list'] as const)(
  'the %s draws the visible fields after the title',
  async (layout) => {
    const { open } = await draw(layout)

    expect(within(open).getByText('Ana')).toBeDefined()
  },
)

test('the select box of a row names its record and reports it', async () => {
  const { onStateChange, open } = await draw('list')

  fireEvent.click(
    within(open).getByRole('checkbox', { name: 'Select Open one' }),
  )

  expect(onStateChange).toHaveBeenCalledTimes(1)
  expect(onStateChange.mock.calls[0]?.[0].selectedIds).toEqual(['t1'])
})

test('the gallery selects nothing', async () => {
  const { open } = await draw('gallery')

  expect(within(open).queryByRole('checkbox')).toBeNull()
})

const card: ComponentProps<typeof CollectionKanbanCard> = {
  marks: null,
  openLabel: 'Open Task',
  rowMenu: null,
  selected: false,
  title: 'Task',
}

test('the footer takes the place of the sub-records count, and null leaves both out', () => {
  const { rerender } = render(
    <CollectionKanbanCard {...card} subRecords="1/3" />,
  )
  expect(screen.getByText('1/3')).toBeDefined()

  rerender(
    <CollectionKanbanCard {...card} footer="Archived" subRecords="1/3" />,
  )
  expect(screen.queryByText('1/3')).toBeNull()
  expect(screen.getByText('Archived')).toBeDefined()

  rerender(<CollectionKanbanCard {...card} footer={null} subRecords="1/3" />)
  expect(screen.queryByText('1/3')).toBeNull()
})

test.each([
  ['a text', 'Acme', 'Acme'],
  ['a list of texts', ['Acme', 'Sales'], 'Acme · Sales'],
  ['an empty list', [], null],
] as const)('a caption takes %s', (_name, caption, shown) => {
  const { container } = render(
    <CollectionTitle caption={caption} title="Task" />,
  )

  expect(container.textContent).toBe(`Task${shown ?? ''}`)
})
