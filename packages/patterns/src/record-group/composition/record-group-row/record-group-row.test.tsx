import { afterEach, expect, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')
const { RecordGroupRow } = await import('./record-group-row')

afterEach(cleanup)

test('reads as a term and its definition', () => {
  render(<RecordGroupRow label="Amount">$ 42,000</RecordGroupRow>)

  expect(screen.getByRole('term').textContent).toBe('Amount')
  expect(screen.getByRole('definition').textContent).toBe('$ 42,000')
})
