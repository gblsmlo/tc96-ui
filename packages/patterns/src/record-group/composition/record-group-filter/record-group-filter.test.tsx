import { afterEach, expect, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const { RecordGroupFilter } = await import('./record-group-filter')

afterEach(cleanup)

test('its name counts the active values', () => {
  render(
    <RecordGroupFilter
      filterValues={{ stage: ['done'], type: ['contract', 'invoice'] }}
      label="Filter"
    />,
  )

  expect(screen.queryByRole('button', { name: 'Filter (3)' })).not.toBeNull()
})

test('sort alone shows no filters and nothing to clear', async () => {
  render(
    <RecordGroupFilter
      clearLabel="Clear filters"
      label="Filter"
      sortLabel="Sort"
      sortOptions={[{ label: 'Closest', value: 'closest' }]}
      sortValue="closest"
    />,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Filter' }))
  const menu = within(await screen.findByRole('menu'))

  expect(menu.getAllByRole('menuitem').map((item) => item.textContent)).toEqual(
    ['SortClosest'],
  )
})
