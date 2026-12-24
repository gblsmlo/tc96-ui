import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { AssignedProperty, AssignedPropertyBadge } =
  await import('./assigned-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const options = [{ label: 'Gabriel Melo', value: 'gabriel' }]

test('is a person property with a name and a placeholder of its own', () => {
  const view = draw(
    <AssignedProperty
      onValueChange={() => undefined}
      options={options}
      value={null}
    />,
  )
  const trigger = view.getByRole('combobox')

  expect(trigger.dataset.empty).toBe('true')
  expect(trigger.textContent).not.toBe('')
  expect(trigger.getAttribute('aria-label')).toMatch(/^.+: .+$/)
})

test('the badge shows the person, or the placeholder without one', () => {
  expect(
    draw(<AssignedPropertyBadge option={options[0] ?? null} />).getByText(
      'Gabriel Melo',
    ),
  ).toBeDefined()
  cleanup()

  const { container } = render(
    <AssignedPropertyBadge option={null} placeholder="No owner" />,
  )
  const surface = container.querySelector<HTMLElement>(
    '[data-slot="property-surface"]',
  )
  expect(surface?.textContent).toBe('No owner')
  expect(surface?.dataset.empty).toBe('true')
})
