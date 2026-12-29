import { afterEach, expect, mock, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { KanbanCard, KanbanCardControl, KanbanCardHeader } =
  await import('../../../kanban-card/components/kanban-card')
const { CollectionFavoriteToggle } =
  await import('./collection-favorite-toggle')

afterEach(cleanup)

const starOf = (favorite: boolean) => {
  const { container, unmount } = render(
    <CollectionFavoriteToggle
      favorite={favorite}
      label="Favorite"
      onFavoriteChange={() => {}}
    />,
  )
  const star = container.querySelector('svg')?.innerHTML
  unmount()
  return star
}

for (const favorite of [false, true]) {
  test(`${favorite ? 'a favorite' : 'a record that is not a favorite'} says its state and reports the other one`, () => {
    const onFavoriteChange = mock()
    render(
      <CollectionFavoriteToggle
        favorite={favorite}
        label="Favorite"
        onFavoriteChange={onFavoriteChange}
      />,
    )
    const button = screen.getByRole('button', { name: 'Favorite' })
    expect(button.getAttribute('aria-pressed')).toBe(String(favorite))
    fireEvent.click(button)
    expect(onFavoriteChange.mock.calls).toEqual([[!favorite]])
  })
}

test('the star of a favorite is not the star of the others', () => {
  expect(starOf(true)).toBeTruthy()
  expect(starOf(true)).not.toBe(starOf(false))
})

test('draws on a kanban card, where the complete toggle does not', () => {
  render(
    <KanbanCard>
      <KanbanCardHeader>
        <KanbanCardControl>
          <CollectionFavoriteToggle
            favorite
            label="Favorite"
            onFavoriteChange={() => {}}
          />
        </KanbanCardControl>
      </KanbanCardHeader>
    </KanbanCard>,
  )
  expect(screen.getByRole('button', { name: 'Favorite' })).toBeTruthy()
})
