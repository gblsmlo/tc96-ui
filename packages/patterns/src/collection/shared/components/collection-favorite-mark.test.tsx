import { afterEach, expect, mock, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { CollectionFavoriteMark } = await import('./collection-favorite-mark')

afterEach(cleanup)

test('without a handler, a favorite has a named star that is not a control', () => {
  const html = renderToStaticMarkup(
    <CollectionFavoriteMark favorite label="Favorite" />,
  )
  expect(html).toContain('role="img"')
  expect(html).toContain('aria-label="Favorite"')
  expect(html).not.toContain('<button')
})

test('without a handler, a record that is not a favorite has no mark', () => {
  expect(
    renderToStaticMarkup(
      <CollectionFavoriteMark favorite={false} label="Favorite" />,
    ),
  ).toBe('')
})

test.each([false, true])(
  'with a handler, the star says favorite=%p and reports the other state',
  (favorite) => {
    const onFavoriteChange = mock()
    render(
      <CollectionFavoriteMark
        favorite={favorite}
        label="Favorite"
        onFavoriteChange={onFavoriteChange}
      />,
    )
    const star = screen.getByRole('button', { name: 'Favorite' })
    expect(star.getAttribute('aria-pressed')).toBe(String(favorite))
    fireEvent.click(star)
    expect(onFavoriteChange.mock.calls).toEqual([[!favorite]])
  },
)
