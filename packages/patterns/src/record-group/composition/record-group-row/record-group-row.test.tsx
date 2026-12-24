import { afterEach, expect, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')
const { RecordGroup } = await import('../record-group/record-group')
const { RecordGroupRow } = await import('./record-group-row')

afterEach(cleanup)

test('reads as a term and its definition', () => {
  render(<RecordGroupRow label="Amount">$ 42,000</RecordGroupRow>)

  expect(screen.getByRole('term').textContent).toBe('Amount')
  expect(screen.getByRole('definition').textContent).toBe('$ 42,000')
})

test('a loading row hides only its value', () => {
  render(
    <RecordGroup title="Contract">
      <RecordGroupRow label="Amount">$ 42,000</RecordGroupRow>
      <RecordGroupRow label="Paid" loading>
        70%
      </RecordGroupRow>
    </RecordGroup>,
  )

  expect(screen.queryByText('$ 42,000')).not.toBeNull()
  expect(screen.queryByText('Paid')).not.toBeNull()
  expect(screen.queryByText('70%')).toBeNull()
})

test('its own loading wins over the group', () => {
  render(
    <RecordGroup loading title="Contract">
      <RecordGroupRow label="Amount">$ 42,000</RecordGroupRow>
      <RecordGroupRow label="Paid" loading={false}>
        70%
      </RecordGroupRow>
    </RecordGroup>,
  )

  expect(screen.queryByText('$ 42,000')).toBeNull()
  expect(screen.queryByText('70%')).not.toBeNull()
})
