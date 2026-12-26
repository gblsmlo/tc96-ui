import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')

const { CrmWidget1 } = await import('./crm-widget-1')
const { CrmWidget2 } = await import('./crm-widget-2')
const { CrmWidget3 } = await import('./crm-widget-3')
const { CrmWidget4 } = await import('./crm-widget-4')
const { CrmWidget5 } = await import('./crm-widget-5')

afterEach(cleanup)

const person = { id: 'ana', label: 'Ana Martins' }
const entry = {
  actor: { ...person, kind: 'person' as const },
  at: '2026-06-12T13:00:00.000Z',
  id: 'call',
  kind: 'action' as const,
  object: 'Acme Corp',
  verb: 'called',
}

test('a deal shows its name, stage, company, value and owner', () => {
  render(
    <CrmWidget3
      deals={[
        {
          company: 'Acme Corp',
          id: 'acme',
          meta: 'Closes Jun 30',
          name: 'Website redesign',
          owner: person,
          stage: { label: 'Won', tone: 'success' },
          value: 48000,
        },
        { id: 'support', name: 'Support plan', value: 4800 },
      ]}
      title="Top deals"
    />,
  )

  expect(screen.getByRole('list', { name: 'Top deals' }).children).toHaveLength(
    2,
  )
  expect(
    within(screen.getByRole('group', { name: 'Owner' })).getByRole('img', {
      name: 'Ana Martins',
    }).textContent,
  ).toBe('AM')
  expect(
    [...screen.getByRole('list', { name: 'Top deals' }).children].map(
      (row) => row.textContent,
    ),
  ).toEqual([
    'Website redesignWonAcme Corp·Closes Jun 30$48,000.00AM',
    'Support plan$4,800.00',
  ])
})

test('without rows the empty text takes the place of the list', () => {
  render(
    <>
      <CrmWidget3 deals={[]} title="Top deals" />
      <CrmWidget1
        labels={{ empty: 'Nothing yet' }}
        entries={[]}
        title="Activity"
      />
    </>,
  )

  expect(screen.getByRole('region', { name: 'Top deals' }).textContent).toBe(
    'Top dealsNo deals',
  )
  expect(screen.getByRole('region', { name: 'Activity' }).textContent).toBe(
    'ActivityNothing yet',
  )
})

test('a contact has a link only for the channels it receives', () => {
  render(
    <CrmWidget2
      email="ana@acme.com"
      person={person}
      phone="+1 415 555 0132"
      whatsapp="+1 (415) 555-0132"
    />,
  )
  const links = [
    ...screen
      .getByRole('region', { name: 'Ana Martins' })
      .querySelectorAll('a'),
  ]

  expect(links.map((link) => [link.textContent, link.href])).toEqual([
    ['Email', 'mailto:ana@acme.com'],
    ['Call', 'tel:+1 415 555 0132'],
    ['WhatsApp', 'https://wa.me/14155550132'],
  ])
  expect(links.map((link) => link.target)).toEqual(['', '', '_blank'])
  expect(links[2]?.rel).toBe('noreferrer')
})

test('the activity of a contact is hidden until it has a list', () => {
  const { rerender } = render(<CrmWidget2 person={person} />)
  expect(screen.queryByText('Recent activity')).toBeNull()

  rerender(<CrmWidget2 entries={[]} person={person} />)
  expect(screen.getByText('No activities')).toBeTruthy()

  rerender(<CrmWidget2 entries={[entry]} person={person} />)
  expect(screen.getByRole('group', { name: 'Recent activity' })).toBeTruthy()
})

test('a pipeline totals its stages and counts a negative one as zero', () => {
  render(
    <CrmWidget4
      stages={[
        { count: 12, id: 'lead', label: 'Lead', value: 75000 },
        { count: 2, id: 'won', label: 'Won', value: 25000 },
        { count: 1, id: 'lost', label: 'Lost', value: -5000 },
      ]}
      title="Pipeline"
    />,
  )

  expect(
    screen.getByRole('region', { name: 'Pipeline' }).textContent,
  ).toStartWith('Pipeline$100,000.00Pipeline total')
  expect(
    screen
      .getAllByRole('listitem')
      .map((stage) => [
        stage.firstElementChild?.textContent,
        stage.lastElementChild?.textContent,
      ]),
  ).toEqual([
    ['Lead12$75,000.00', '75.00%'],
    ['Won2$25,000.00', '25.00%'],
    ['Lost1-$5,000.00', '0.00%'],
  ])
  expect(
    screen
      .getAllByRole('meter')
      .map((meter) => meter.getAttribute('aria-valuenow')),
  ).toEqual(['75000', '25000', '0'])
})

test('a contact formats the amount of each deal and hides what it has not', () => {
  const contact = { email: 'ana@acme.com', name: 'Ana Martins' }
  const { rerender } = render(<CrmWidget5 contact={contact} />)
  expect(screen.queryByRole('list')).toBeNull()
  expect(screen.queryByRole('button')).toBeNull()

  rerender(
    <CrmWidget5
      contact={contact}
      currency="USD"
      items={[{ amount: 4800, icon: null, id: 'acme', label: 'Acme Corp' }]}
      onAction={() => {}}
    />,
  )
  expect(screen.getByRole('list', { name: 'Deals' }).textContent).toBe(
    'Acme Corp$4,800',
  )
  expect(screen.getByRole('button', { name: 'Send proposal' })).toBeTruthy()
})

test.each([
  [
    'CrmWidget1',
    (state: object) => <CrmWidget1 entries={[]} title="Title" {...state} />,
  ],
  ['CrmWidget2', (state: object) => <CrmWidget2 {...state} />],
  [
    'CrmWidget3',
    (state: object) => <CrmWidget3 deals={[]} title="Title" {...state} />,
  ],
  [
    'CrmWidget4',
    (state: object) => <CrmWidget4 stages={[]} title="Title" {...state} />,
  ],
  ['CrmWidget5', (state: object) => <CrmWidget5 {...state} />],
])('%s shows its loading state, then its error with a retry', (_, block) => {
  const onRetry = mock()
  const { container, rerender } = render(block({ error: true, pending: true }))
  expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

  rerender(block({ error: true, onRetry }))
  expect(container.querySelector('[aria-busy="true"]')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(onRetry).toHaveBeenCalledTimes(1)
})

test('a long activity feed collapses past the visible entries', () => {
  render(
    <CrmWidget1
      entries={[entry, { ...entry, id: 'email' }]}
      expand={{ visibleCount: 1 }}
      title="Activities"
    />,
  )

  expect(
    within(screen.getByRole('group', { name: 'Activities' })).getAllByRole(
      'listitem',
    ),
  ).toHaveLength(1)
  expect(screen.getByRole('button', { name: 'View all (+1)' })).toBeTruthy()
})
