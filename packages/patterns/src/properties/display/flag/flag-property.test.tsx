import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { FlagProperty } = await import('./flag-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const On = () => <svg data-testid="on" />
const Off = () => <svg data-testid="off" />
const flag = {
  activeIcon: On,
  ariaLabel: 'Due',
  inactiveIcon: Off,
  inactiveLabel: 'On time',
  label: 'Late',
}

test('an active flag is an image named by its label', () => {
  const view = draw(<FlagProperty {...flag} active />)

  expect(view.getByRole('img', { name: 'Due: Late' }).textContent).toBe('Late')
  expect(view.getByTestId('on')).toBeDefined()
})

test('an inactive flag draws nothing until it is asked to', () => {
  expect(
    render(<FlagProperty {...flag} active={false} />).container.innerHTML,
  ).toBe('')
  cleanup()

  const view = draw(<FlagProperty {...flag} active={false} showInactive />)
  expect(view.getByRole('img', { name: 'Due: On time' })).toBeDefined()
  expect(view.getByTestId('off')).toBeDefined()
})

test('an inactive flag without a label of its own keeps the label', () => {
  expect(
    draw(<FlagProperty active={false} label="Late" showInactive />).getByText(
      'Late',
    ),
  ).toBeDefined()
})

test('draws no icon without one', () => {
  const { container } = render(<FlagProperty active label="Late" />)

  expect(container.querySelector('svg')).toBeNull()
})
