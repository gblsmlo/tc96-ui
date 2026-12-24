import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { BuildingsIcon, CubeIcon, PackageIcon } =
  await import('@phosphor-icons/react')
const { ReferenceProperty } = await import('./reference-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const shapeOf = (element: ReactElement) => {
  const { container } = render(element)
  const shape = container.querySelector('svg')?.innerHTML
  cleanup()
  return shape
}

test('each kind has its icon, and a record is the default', () => {
  expect(shapeOf(<ReferenceProperty kind="account" label="Acme" />)).toBe(
    shapeOf(<BuildingsIcon />),
  )
  expect(shapeOf(<ReferenceProperty kind="product" label="Pro" />)).toBe(
    shapeOf(<PackageIcon />),
  )
  expect(shapeOf(<ReferenceProperty kind="record" label="Lead" />)).toBe(
    shapeOf(<CubeIcon />),
  )
  expect(shapeOf(<ReferenceProperty label="Lead" />)).toBe(
    shapeOf(<CubeIcon />),
  )
})

test('is a named image with no control', () => {
  const view = draw(
    <ReferenceProperty ariaLabel="Account" kind="account" label="Acme" />,
  )

  expect(
    view.getByRole('img', { name: 'Account: Acme' }).hasAttribute('tabindex'),
  ).toBe(false)
  expect(view.queryByRole('button')).toBeNull()
  expect(view.queryByRole('link')).toBeNull()
})
