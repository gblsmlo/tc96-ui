import { expect, test } from 'bun:test'
import { renderToString } from 'react-dom/server'
import { SearchInput } from './components/search-input'

test('searches without a list around it, and only `outline` drops the background', () => {
  const standard = renderToString(<SearchInput />)

  expect(standard).toContain('type="search"')
  expect(standard).not.toContain('bg-transparent dark:bg-transparent')
  expect(renderToString(<SearchInput variant="outline" />)).toContain(
    'dark:bg-transparent',
  )
})
