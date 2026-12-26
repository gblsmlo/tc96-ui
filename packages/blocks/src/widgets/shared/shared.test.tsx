import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { act, cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { ExpandableList } = await import('./expandable-list')
const { StatList } = await import('./stat-list')

afterEach(cleanup)

const rows = ['One', 'Two', 'Three', 'Four']
const list = (shown: readonly string[]) => (
  <ul>
    {shown.map((row) => (
      <li key={row}>{row}</li>
    ))}
  </ul>
)

test('a short list has no button', () => {
  render(
    <ExpandableList items={rows} visibleCount={4}>
      {list}
    </ExpandableList>,
  )

  expect(screen.getAllByRole('listitem')).toHaveLength(4)
  expect(screen.queryByRole('button')).toBeNull()
})

test('the button receives the number of hidden rows', () => {
  render(
    <ExpandableList
      expandLabel={(hidden) => `${hidden} more`}
      items={rows}
      visibleCount={3}
    >
      {list}
    </ExpandableList>,
  )

  expect(screen.getAllByRole('listitem')).toHaveLength(3)
  expect(screen.getByRole('button').textContent).toBe('1 more')
})

test('a controlled list asks to expand and waits for the caller', () => {
  const onExpandedChange = mock()
  render(
    <ExpandableList
      expanded={false}
      items={rows}
      onExpandedChange={onExpandedChange}
      visibleCount={3}
    >
      {list}
    </ExpandableList>,
  )
  fireEvent.click(screen.getByRole('button'))

  expect(onExpandedChange).toHaveBeenCalledTimes(1)
  expect(onExpandedChange).toHaveBeenCalledWith(true)
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
})

test('without a collapse label an expanded list has no button', async () => {
  await act(async () =>
    render(
      <ExpandableList
        collapseLabel=""
        defaultExpanded
        items={rows}
        visibleCount={3}
      >
        {list}
      </ExpandableList>,
    ),
  )

  expect(screen.getAllByRole('listitem')).toHaveLength(4)
  expect(screen.queryByRole('button')).toBeNull()
})

test('an uncontrolled list shows every row and folds back', async () => {
  render(
    <ExpandableList items={rows} visibleCount={3}>
      {list}
    </ExpandableList>,
  )

  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'View all (+1)' }))
  })
  expect(screen.getAllByRole('listitem')).toHaveLength(4)

  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'View less' }))
  })
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
})

test('each stat pairs its label with its value', () => {
  render(
    <StatList
      stats={[
        { id: 'current', label: 'This month', value: '$12,450' },
        { id: 'previous', label: 'Last month', value: '$10,230' },
      ]}
    />,
  )

  expect(
    screen
      .getAllByRole('term')
      .map((term) => [term.textContent, term.nextElementSibling?.textContent]),
  ).toEqual([
    ['This month', '$12,450'],
    ['Last month', '$10,230'],
  ])
})
