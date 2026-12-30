import { expect, test } from 'bun:test'
import { firstLoadOf } from '../layout-shared/test/first-load'

test.each([
  'app-shell/composition/app-shell-search/app-shell-search.tsx',
  'navbar/composition/navbar-search/navbar-search.tsx',
])('%s loads the search dialog only when it opens', (entry) => {
  const { files } = firstLoadOf(entry)

  expect(files).toContain('header-shared/components/header-search.tsx')
  expect(files.filter((file) => file.startsWith('command/'))).toEqual([])
})
