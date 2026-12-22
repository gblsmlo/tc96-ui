import { afterEach, expect, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, render } = await import('@testing-library/react')
const { NavbarMenu } = await import('./navbar-menu')

afterEach(cleanup)

test('throws outside a Navbar', () => {
  const error = console.error
  console.error = () => {}

  expect(() => render(<NavbarMenu />)).toThrow(
    'NavbarMenu must be used inside a Navbar.',
  )

  console.error = error
})
