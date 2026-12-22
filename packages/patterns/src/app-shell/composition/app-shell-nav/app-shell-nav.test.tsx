import { afterEach, expect, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, render } = await import('@testing-library/react')
const { AppShellNav } = await import('./app-shell-nav')

afterEach(cleanup)

test('throws outside an AppShell', () => {
  const error = console.error
  console.error = () => {}

  expect(() => render(<AppShellNav groups={[]} />)).toThrow(
    'AppShellNav must be used inside an AppShell.',
  )

  console.error = error
})
