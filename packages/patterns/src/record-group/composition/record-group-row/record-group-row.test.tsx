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

test('a wide label and the muted tone of an empty value are options of the row', () => {
  const { container, rerender } = render(
    <RecordGroupRow label="Amount">Add</RecordGroupRow>,
  )
  const part = (name: string) =>
    container.querySelector(`[data-slot=record-group-row-${name}]`)?.className
  expect(part('label')).toContain('w-28')
  expect(part('value')).not.toContain('text-muted-foreground')

  rerender(
    <RecordGroupRow emptyTone="muted" label="Amount" labelWidth="wide">
      Add
    </RecordGroupRow>,
  )
  expect(part('label')).toContain('w-38')
  expect(part('value')).toContain('text-muted-foreground')
})
