import { afterEach, expect, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')

const { DeliveryWidget1 } = await import('./delivery-widget-1')
const { DeliveryWidget2 } = await import('./delivery-widget-2')

afterEach(cleanup)

const delivery = { address: '1 Main St', duration: '37 min', tracking: '#A1' }

test('a delivery reads as loading until it arrives', () => {
  const { container, rerender } = render(<DeliveryWidget1 />)
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()

  rerender(<DeliveryWidget1 delivery={delivery} />)
  expect(
    screen.getByRole('region', { name: 'Delivery details' }).textContent,
  ).toContain('1 Main St')
})

test('the first delivery is a card and the second is framed', () => {
  render(
    <>
      <DeliveryWidget1 delivery={delivery} />
      <DeliveryWidget2 delivery={delivery} />
    </>,
  )
  expect(
    screen
      .getAllByRole('region', { name: 'Delivery details' })
      .map((card) => card.dataset.variant),
  ).toEqual(['card', 'frame'])
})

test('the menu needs both its actions and their handler', () => {
  const actions = [{ id: 'copy', label: 'Copy tracking' }]
  const { rerender } = render(
    <DeliveryWidget1 actions={actions} delivery={delivery} />,
  )
  expect(screen.queryByRole('button')).toBeNull()

  rerender(
    <DeliveryWidget1
      actions={actions}
      delivery={delivery}
      onActionSelect={() => {}}
    />,
  )
  expect(
    screen.getByRole('button', { name: 'More delivery actions' }),
  ).toBeTruthy()
})
