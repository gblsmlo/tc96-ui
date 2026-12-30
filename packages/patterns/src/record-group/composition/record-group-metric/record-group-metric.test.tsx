import { afterEach, expect, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')
const { RecordGroupMetric } = await import('./record-group-metric')

afterEach(cleanup)

test('reads as a term and its definition, with no meter', () => {
  render(<RecordGroupMetric label="Paid" target="of 12" value="8" />)

  expect(screen.getByRole('term').textContent).toBe('Paid')
  expect(screen.getByRole('definition').textContent).toBe('8of 12')
  expect(screen.queryByRole('meter')).toBeNull()
})

test('progress adds a meter named by the label', () => {
  render(<RecordGroupMetric label="Paid" progress={0.7} value="70%" />)

  expect(
    screen.getByRole('meter', { name: 'Paid' }).getAttribute('aria-valuenow'),
  ).toBe('70')
})

test('a progress over a zero goal reads as zero', () => {
  render(<RecordGroupMetric label="Paid" progress={0 / 0} value="0%" />)

  expect(
    screen.getByRole('meter', { name: 'Paid' }).getAttribute('aria-valuenow'),
  ).toBe('0')
})

test('the icon has a frame only when asked', () => {
  const Glyph = () => <svg />
  const { container, rerender } = render(
    <RecordGroupMetric icon={Glyph} label="Paid" value="8" />,
  )
  expect(container.querySelector('[data-slot=icon-frame]')).toBeNull()

  rerender(
    <RecordGroupMetric
      icon={Glyph}
      iconVariant="frame"
      label="Paid"
      value="8"
    />,
  )
  expect(container.querySelector('[data-slot=icon-frame] svg')).not.toBeNull()
})
