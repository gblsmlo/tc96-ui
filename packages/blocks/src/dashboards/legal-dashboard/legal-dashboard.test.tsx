import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { LegalDashboard1 } = await import('./legal-dashboard-1')

afterEach(cleanup)

const none = { appointments: [], deadlines: [], queues: [] }

test('a deadline shows its fatal date, how long is left and its link', () => {
  const { container } = render(
    <LegalDashboard1
      {...none}
      deadlines={[
        {
          daysLeft: 'Due today',
          fatalDate: '2026-11-25',
          href: '/deadlines/1',
          id: 'd1',
          lawsuitTitle: 'Silva v. Bank',
          title: 'Answer',
          urgency: 'today',
        },
      ]}
      timeZone="UTC"
    />,
  )
  expect(
    screen.getByRole('link', { name: /Answer/ }).getAttribute('href'),
  ).toBe('/deadlines/1')
  expect(screen.getByText(/Silva v\. Bank.*11\/25/)).toBeTruthy()
  expect(container.querySelector('[data-urgency="today"]')?.textContent).toBe(
    'Due today',
  )
})

test('the publications have a panel only when they are passed', () => {
  const { rerender } = render(
    <LegalDashboard1 {...none} metrics={{ overdue: { count: 2 } }} />,
  )
  expect(
    screen.queryByRole('region', { name: 'Publications to decide on' }),
  ).toBeNull()

  rerender(
    <LegalDashboard1
      {...none}
      metrics={{ overdue: { count: 2 } }}
      publications={[]}
    />,
  )
  expect(
    screen.getByRole('region', { name: 'Publications to decide on' }),
  ).toBeTruthy()
})

test('it shows loading, then the error with a retry, then the empty state', () => {
  const onRetry = mock()
  const { container, rerender } = render(
    <LegalDashboard1 {...none} error onRetry={onRetry} pending />,
  )
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

  rerender(<LegalDashboard1 {...none} error onRetry={onRetry} />)
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
  expect(screen.queryByText('Nothing pending')).toBeNull()

  rerender(<LegalDashboard1 {...none} />)
  expect(screen.getByText('Nothing pending')).toBeTruthy()
})
