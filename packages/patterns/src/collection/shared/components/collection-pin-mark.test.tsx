import { expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { CollectionPinMark } from './collection-pin-mark'

test('a pinned record has a named pin that is not a control', () => {
  const html = renderToStaticMarkup(<CollectionPinMark label="Pinned" pinned />)

  expect(html).toContain('aria-label="Pinned"')
  expect(html).not.toContain('<button')
})

test('a record that is not pinned has no mark', () => {
  expect(
    renderToStaticMarkup(<CollectionPinMark label="Pinned" pinned={false} />),
  ).toBe('')
})
