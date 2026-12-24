import { afterEach, expect, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')
const { RecordGroupSubgroup } = await import('./record-group-subgroup')

afterEach(cleanup)

test('is a heading and not a landmark', () => {
  render(<RecordGroupSubgroup title="Fees" />)

  expect(
    screen.queryByRole('heading', { level: 3, name: 'Fees' }),
  ).not.toBeNull()
  expect(screen.queryByRole('region')).toBeNull()
})

test('its name includes the count and the meta', () => {
  render(<RecordGroupSubgroup count={4} meta="Draft" title="Fees" />)

  expect(screen.getByRole('button').textContent?.replaceAll(/\s+/g, '')).toBe(
    'Fees4Draft',
  )
})

test('follows open when controlled', () => {
  const subgroup = (open: boolean) => (
    <RecordGroupSubgroup open={open} title="Fees">
      Amount
    </RecordGroupSubgroup>
  )
  const { rerender } = render(subgroup(false))
  expect(screen.queryByText('Amount')).toBeNull()
  rerender(subgroup(true))

  expect(screen.queryByText('Amount')).not.toBeNull()
})

test('not collapsible: the rows show and there is no trigger', () => {
  render(
    <RecordGroupSubgroup collapsible={false} title="Fees">
      Amount
    </RecordGroupSubgroup>,
  )

  expect(screen.queryByRole('button')).toBeNull()
  expect(screen.queryByText('Amount')).not.toBeNull()
})
