import { afterEach, expect, test } from 'bun:test'

await import('../../../../test/dom')

const { cleanup, render, screen, within } =
  await import('@testing-library/react')

const { Team2 } = await import('.')

afterEach(cleanup)

const week = (id: string, planned: number, capacity: number) => ({
  capacity,
  id,
  label: id,
  planned,
})

const member = {
  id: 'ana',
  name: 'Ana Souza',
  person: { id: 'ana', label: 'Ana Souza' },
  role: 'Design',
  timeOff: null,
  unestimated: 0,
  weeks: [week('Now', 40, 32), week('Next', 8, 0), week('After', 32, 32)],
}

const rowOf = async () => {
  const row = (await screen.findByText('Ana Souza')).closest('tr')
  if (!row) throw new Error('No row')
  return row
}

test('this week tells the hours over, also to a screen reader', async () => {
  render(<Team2 records={[member]} />)
  const meter = within(await rowOf()).getByRole('meter')
  expect(meter.getAttribute('aria-valuetext')).toBe('40 of 32h, 8h over')
})

test('work in a week off is over, and a full week is not', async () => {
  render(<Team2 records={[member]} />)
  const weeks = within(await rowOf()).getAllByRole('listitem')
  expect(weeks.map((item) => item.getAttribute('data-over'))).toEqual([
    'true',
    'false',
  ])
})

test('the limit can be lower than the whole capacity', async () => {
  render(<Team2 overFrom={0.8} records={[member]} />)
  const weeks = within(await rowOf()).getAllByRole('listitem')
  expect(weeks.at(-1)?.getAttribute('data-over')).toBe('true')
})
