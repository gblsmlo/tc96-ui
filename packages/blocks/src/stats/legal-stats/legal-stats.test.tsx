import { afterEach, expect, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, render, screen, within } =
  await import('@testing-library/react')

const { LegalStats1 } = await import('./legal-stats-1')

afterEach(cleanup)

const summary = {
  cases: { active: 1186, withoutNextAction: 9 },
  deadlines: {
    days: [
      { count: 3, date: '2026-12-10' },
      { count: 4, date: '2026-12-11' },
    ],
    overdue: 2,
  },
  hearings: {
    count: 5,
    next: { place: 'Court 2', startsAt: '2026-12-12T01:00:00.000Z' },
  },
  publications: { arrivedToday: 15, late: 2, waiting: 6 },
  today: '2026-12-10',
}

const stat = (name: string) => within(screen.getByRole('region', { name }))

test('the overdue deadlines are written apart from the ones to come', () => {
  render(<LegalStats1 summary={summary} />)
  const deadlines = stat('Deadlines in 2 business days')

  expect(deadlines.getByText('7')).toBeTruthy()
  expect(deadlines.getByText('2').parentElement?.textContent).toBe('2overdue')
})

test('the publications add up every waiting time', () => {
  render(<LegalStats1 summary={summary} />)
  const publications = stat('Publications to handle')

  expect(publications.getByText('23')).toBeTruthy()
  expect(publications.getByText('15 today')).toBeTruthy()
  expect(publications.getByText('6 for up to 2 days')).toBeTruthy()
})

test('the cases with a next action are the active ones less the ones without', () => {
  render(<LegalStats1 summary={summary} />)
  const cases = stat('Active cases')

  expect(cases.getByText('1,186')).toBeTruthy()
  expect(
    cases
      .getByRole('meter', { name: 'Cases with a next action' })
      .getAttribute('aria-valuetext'),
  ).toBe('1,177')
})

test.each([
  ['America/Sao_Paulo', '2026-12-11', /^Today, 10:00\sPM$/],
  ['America/Sao_Paulo', '2026-12-10', /^Tomorrow, 10:00\sPM$/],
  ['UTC', '2026-12-10', /^Sat, Dec 12, 1:00\sAM$/],
])('in %s on %s the hearing reads %p', (timeZone, today, text) => {
  render(<LegalStats1 summary={{ ...summary, today }} timeZone={timeZone} />)

  expect(stat('Hearings this week').getByText(text)).toBeTruthy()
})

test('an office with nothing to do draws empty stats', () => {
  render(
    <LegalStats1
      summary={{
        cases: { active: 0, withoutNextAction: 0 },
        deadlines: { days: [], overdue: 0 },
        hearings: { count: 0 },
        publications: { arrivedToday: 0, late: 0, waiting: 0 },
        today: '2026-12-10',
      }}
    />,
  )

  expect(document.body.innerHTML).not.toContain('NaN')
  expect(stat('Hearings this week').getByText('none scheduled')).toBeTruthy()
})

test('without a summary it says there is no data', () => {
  render(<LegalStats1 />)

  expect(screen.getByText('No legal data yet')).toBeTruthy()
})
