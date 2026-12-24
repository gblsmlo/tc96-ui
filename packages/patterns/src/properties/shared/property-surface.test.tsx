import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { PropertySurface } = await import('./property-surface')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

test('a label turns the value into a named image', () => {
  const view = draw(
    <PropertySurface aria-label="Status: Done">Done</PropertySurface>,
  )

  expect(view.getByRole('img', { name: 'Status: Done' }).textContent).toBe(
    'Done',
  )
})

test('a rendered element keeps its own role', () => {
  const view = draw(
    <PropertySurface
      aria-label="Status: Done"
      render={<button type="button" />}
      variant="plain"
    >
      Done
    </PropertySurface>,
  )

  expect(view.getByRole('button', { name: 'Status: Done' })).toBeDefined()
  expect(view.queryByRole('img')).toBeNull()
})

test('marks the variant, and the empty value only while muted', () => {
  const view = draw(
    <>
      <PropertySurface>Done</PropertySurface>
      <PropertySurface muted variant="plain">
        No status
      </PropertySurface>
    </>,
  )
  const marks = ({ dataset }: HTMLElement) => ({ ...dataset })

  expect(marks(view.getByText('Done'))).toEqual({
    slot: 'property-surface',
    variant: 'badge',
  })
  expect(marks(view.getByText('No status'))).toEqual({
    empty: 'true',
    slot: 'property-surface',
    variant: 'plain',
  })
})
