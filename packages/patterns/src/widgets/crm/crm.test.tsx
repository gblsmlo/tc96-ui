import { afterEach, expect, test } from 'bun:test'

await import('../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')
const { ActivityFeedWidget, ContactWidget, DealsWidget, PipelineWidget } =
  await import('./index')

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
    <DealsWidget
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
  expect(screen.getByRole('list', { name: 'Owner' }).textContent).toBe(
    'AMAna Martins',
  )
  expect(
    [...screen.getByRole('list', { name: 'Top deals' }).children].map(
      (row) => row.textContent,
    ),
  ).toEqual([
    'Website redesignWonAcme Corp·Closes Jun 30$48,000.00AMAna Martins',
    'Support plan$4,800.00',
  ])
})

test('without rows the empty text takes the place of the list', () => {
  render(
    <>
      <DealsWidget deals={[]} title="Top deals" />
      <ActivityFeedWidget
        emptyLabel="Nothing yet"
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
    <ContactWidget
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
  const { rerender } = render(<ContactWidget person={person} />)
  expect(screen.queryByText('Recent activity')).toBeNull()

  rerender(<ContactWidget entries={[]} person={person} />)
  expect(screen.getByText('No activities')).toBeTruthy()

  rerender(<ContactWidget entries={[entry]} person={person} />)
  expect(screen.getByRole('group', { name: 'Recent activity' })).toBeTruthy()
})

test('a pipeline totals its stages and counts a negative one as zero', () => {
  render(
    <PipelineWidget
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
    screen.getAllByRole('listitem').map((stage) => stage.textContent),
  ).toEqual([
    'Lead12$75,000.0075.00%',
    'Won2$25,000.0025.00%',
    'Lost1-$5,000.000.00%',
  ])
})
