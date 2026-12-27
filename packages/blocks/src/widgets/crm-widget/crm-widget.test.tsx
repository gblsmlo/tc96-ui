import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')

const { CrmWidget1 } = await import('./crm-widget-1')
const { CrmWidget2 } = await import('./crm-widget-2')
const { CrmWidget3 } = await import('./crm-widget-3')
const { CrmWidget4 } = await import('./crm-widget-4')
const { CrmWidget5 } = await import('./crm-widget-5')
const { CrmWidget6 } = await import('./crm-widget-6')
const { CrmWidget7 } = await import('./crm-widget-7')
const { CrmWidget8 } = await import('./crm-widget-8')
const { CrmWidget9 } = await import('./crm-widget-9')
const { defaultCrmWidget9Labels } = await import('./crm-widget-9/labels')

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

test('a deal shows its name, company, value and stage', () => {
  render(
    <CrmWidget3
      deals={[
        {
          company: 'Acme Corp',
          id: 'acme',
          meta: 'Closes Jun 30',
          name: 'Website redesign',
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
    [...screen.getByRole('list', { name: 'Top deals' }).children].map(
      (row) => row.textContent,
    ),
  ).toEqual([
    'Website redesignAcme Corp·Closes Jun 30$48,000.00Won',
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

  rerender(
    <CrmWidget5
      contact={contact}
      currency="USD"
      items={[{ amount: 4800, icon: null, id: 'acme', label: 'Acme Corp' }]}
    />,
  )
  expect(screen.getByRole('list', { name: 'Deals' }).textContent).toBe(
    'Acme Corp$4,800',
  )
  expect(screen.queryByRole('button')).toBeNull()
})

test('a contact shows its alert only when it has one', () => {
  const contact = { email: 'ana@acme.com', name: 'Ana Martins' }
  const { container, rerender } = render(
    <CrmWidget6 contact={contact} onAction={() => {}} />,
  )
  expect(container.querySelector('[data-slot="contact-corner"]')).toBeNull()

  rerender(
    <CrmWidget6
      contact={{ ...contact, alert: { label: 'Follow-up overdue' } }}
      onAction={() => {}}
    />,
  )
  expect(
    container.querySelector('[data-slot="contact-corner"]')?.textContent,
  ).toBe('Follow-up overdue')
})

test('the profile contact centers its header and keeps the alert', () => {
  const contact = {
    alert: { label: 'Follow-up overdue' },
    email: 'ana@acme.com',
    name: 'Ana Martins',
  }
  const { container } = render(
    <>
      <CrmWidget6 contact={contact} onAction={() => {}} />
      <CrmWidget7 contact={contact} onAction={() => {}} />
    </>,
  )

  expect(
    [
      ...container.querySelectorAll<HTMLElement>(
        '[data-slot="contact-header"]',
      ),
    ].map((header) => header.dataset.align),
  ).toEqual(['start', 'center'])
  expect(
    [...container.querySelectorAll('[data-slot="contact-corner"]')].map(
      (badge) => badge.textContent,
    ),
  ).toEqual(['Follow-up overdue', 'Follow-up overdue'])
})

test('the menu of the profile contact needs its actions and their handler', async () => {
  const props = {
    actions: [{ id: 'open', label: 'Open contact' }],
    contact: { email: 'ana@acme.com', name: 'Ana Martins' },
    onAction: () => {},
  }
  const onActionSelect = mock()
  const { rerender } = render(<CrmWidget7 {...props} />)
  expect(
    screen.queryByRole('button', { name: 'More contact actions' }),
  ).toBeNull()

  rerender(<CrmWidget7 {...props} onActionSelect={onActionSelect} />)
  fireEvent.click(screen.getByRole('button', { name: 'More contact actions' }))
  fireEvent.click(await screen.findByRole('menuitem', { name: 'Open contact' }))
  expect(onActionSelect).toHaveBeenCalledWith('open')
})

test('the relationship shows the chosen kinds, or every kind without a choice', async () => {
  const onKindFilterChange = mock()
  const props = {
    onAction: () => {},
    periods: [{ calls: 2, label: 'May', meetings: 1, messages: 5, tasks: 0 }],
    title: 'Relationship',
  }
  const { rerender } = render(<CrmWidget8 {...props} />)
  const card = screen.getByRole('region', { name: 'Relationship' })
  const legend = () =>
    [...card.querySelectorAll('[data-series]')].map((kind) => kind.textContent)
  expect(legend()).toEqual(['Calls', 'Messages', 'Meetings', 'Tasks'])
  expect(
    screen.queryByRole('button', { name: 'Filter interactions' }),
  ).toBeNull()

  rerender(
    <CrmWidget8
      {...props}
      kindFilter={['tasks', 'calls']}
      onKindFilterChange={onKindFilterChange}
    />,
  )
  expect(legend()).toEqual(['Calls', 'Tasks'])
  fireEvent.click(
    screen.getByRole('button', { name: 'Filter interactions, 2 selected' }),
  )
  fireEvent.click(
    await screen.findByRole('menuitemcheckbox', { name: 'Messages' }),
  )
  expect(onKindFilterChange).toHaveBeenLastCalledWith([
    'calls',
    'messages',
    'tasks',
  ])

  rerender(<CrmWidget8 {...props} kindFilter={['tasks']} />)
  expect(screen.getByText('No interactions')).toBeTruthy()
})

test('the relationship card links only to the channels it receives', () => {
  const props = { onAction: () => {}, periods: [], title: 'Relationship' }
  const { rerender } = render(
    <CrmWidget8
      {...props}
      email="ana@acme.com"
      phone="+14155550132"
      whatsapp="+1 415 555 0132"
    />,
  )
  expect(
    screen
      .getAllByRole('link')
      .map((link) => [
        link.getAttribute('aria-label'),
        link.getAttribute('href'),
      ]),
  ).toEqual([
    ['Call', 'tel:+14155550132'],
    ['WhatsApp', 'https://wa.me/14155550132'],
    ['Email', 'mailto:ana@acme.com'],
  ])

  rerender(<CrmWidget8 {...props} />)
  expect(screen.queryByRole('link')).toBeNull()
})

const stages = [
  { id: 'new', label: 'New' },
  { id: 'proposal', label: 'Proposal' },
]

test('an opportunity moves to the next stage, and is won in the last one', () => {
  const onAdvance = mock()
  const onWin = mock()
  const props = { onAdvance, onWin, stages, title: 'Progress' }
  const { rerender } = render(<CrmWidget9 {...props} stage="new" />)
  expect(screen.getByText('Stage 1 of 2')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Move to Proposal' }))
  expect(onAdvance).toHaveBeenCalledWith('proposal')

  rerender(<CrmWidget9 {...props} stage="proposal" />)
  fireEvent.click(screen.getByRole('button', { name: 'Mark as won' }))
  expect(onWin).toHaveBeenCalledTimes(1)
})

test('a stage that is not in the pipeline shows the empty text', () => {
  render(<CrmWidget9 stage="gone" stages={stages} title="Progress" />)
  expect(screen.getByText(defaultCrmWidget9Labels.empty)).toBeTruthy()
  expect(screen.queryByRole('list')).toBeNull()
})

test('a closed opportunity shows its result in place of the alert, with no button', () => {
  render(
    <CrmWidget9
      alert={{ label: 'Late' }}
      onAdvance={() => {}}
      outcome="lost"
      stage="new"
      stages={stages}
      title="Progress"
    />,
  )
  expect(screen.getByText('Lost')).toBeTruthy()
  expect(screen.queryByText('Late')).toBeNull()
  expect(screen.queryByRole('button')).toBeNull()
})

test('the button of a contact reports its action', () => {
  const onAction = mock()
  render(
    <CrmWidget6
      contact={{ email: 'ana@acme.com', name: 'Ana Martins' }}
      onAction={onAction}
    />,
  )

  fireEvent.click(screen.getByRole('button', { name: 'Send proposal' }))
  expect(onAction).toHaveBeenCalledTimes(1)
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
  [
    'CrmWidget6',
    (state: object) => <CrmWidget6 onAction={() => {}} {...state} />,
  ],
  [
    'CrmWidget7',
    (state: object) => <CrmWidget7 onAction={() => {}} {...state} />,
  ],
  [
    'CrmWidget8',
    (state: object) => (
      <CrmWidget8 onAction={() => {}} periods={[]} title="Title" {...state} />
    ),
  ],
  [
    'CrmWidget9',
    (state: object) => (
      <CrmWidget9 stage="new" stages={stages} title="Title" {...state} />
    ),
  ],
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
