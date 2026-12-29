import { expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { CollectionFavoriteMark } from './collection-favorite-mark'

test('a favorite has a named star that is not a control', () => {
  const html = renderToStaticMarkup(
    <CollectionFavoriteMark favorite label="Favorite" />,
  )
  expect(html).toContain('role="img"')
  expect(html).toContain('aria-label="Favorite"')
  expect(html).not.toContain('<button')
})

test('a record that is not a favorite has no mark', () => {
  expect(
    renderToStaticMarkup(
      <CollectionFavoriteMark favorite={false} label="Favorite" />,
    ),
  ).toBe('')
})
