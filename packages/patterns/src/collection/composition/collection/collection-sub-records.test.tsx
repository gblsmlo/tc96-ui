import { afterEach, expect, mock, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const { Collection, collectionType, defineCollection, defineCollectionParts } =
  await import('../../index')

afterEach(cleanup)

interface Task {
  readonly id: string
  readonly name: string
  readonly subtasks?: readonly Task[]
}

const definition = defineCollection({
  key: 'sub-records',
  record: {
    type: collectionType<Task>(),
    key: 'id',
    label: 'name',
    subRecords: { create: { fields: [] }, field: 'subtasks' },
  },
  layouts: { datatable: true },
  columns: [{ id: 'name' }],
  selection: true,
  labels: { columns: { name: 'Name' } },
})

const parts = defineCollectionParts(definition, {
  cells: { name: ({ record }) => record.name },
})

test('the selection bar opens the create dialog of the only selected record, whose code loads then', async () => {
  const onAction = mock()
  render(
    <Collection
      definition={definition}
      locale="en"
      onAction={onAction}
      parts={parts}
      records={[{ id: 't1', name: 'Launch', subtasks: [] }]}
    />,
  )
  const row = (await screen.findByText('Launch')).closest('tr')
  if (!row) throw new Error('No row.')
  fireEvent.click(within(row).getByRole('checkbox'))
  fireEvent.click(await screen.findByRole('button', { name: /sub-/i }))

  const dialog = await screen.findByRole('dialog')
  fireEvent.change(within(dialog).getAllByRole('textbox')[0] as HTMLElement, {
    target: { value: 'Write the post' },
  })
  fireEvent.click(within(dialog).getByRole('button', { name: /create/i }))

  expect(onAction).toHaveBeenCalledWith(
    expect.objectContaining({
      parentId: 't1',
      title: 'Write the post',
      type: 'createSubRecord',
    }),
  )
})
