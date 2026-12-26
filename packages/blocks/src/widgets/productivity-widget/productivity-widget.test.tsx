import { afterEach, expect, mock, setSystemTime, test } from 'bun:test'

await import('../../../test/dom')

const { act, cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')

const { ProductivityWidget1 } = await import('./productivity-widget-1')
const { ProductivityWidget2 } = await import('./productivity-widget-2')
const { ProductivityWidget3 } = await import('./productivity-widget-3')
const { ProductivityWidget4 } = await import('./productivity-widget-4')
const { ProductivityWidget5 } = await import('./productivity-widget-5')
const { ProductivityWidget6 } = await import('./productivity-widget-6')
const { ProductivityWidget7 } = await import('./productivity-widget-7')

afterEach(cleanup)

const copy = (writeText: () => Promise<void>) =>
  Object.defineProperty(window.navigator, 'clipboard', {
    configurable: true,
    value: { writeText },
  })

const meeting = {
  end: new Date('2026-10-02T15:00:00Z'),
  start: new Date('2026-10-02T13:30:00Z'),
  timeZone: 'UTC',
  title: 'Product meeting',
}

test('the trend stays under the title, with or without an action', () => {
  const data = [{ label: 'Jan', value: 1 }]
  const trend = () =>
    document.querySelector(
      '[data-slot="card-description"] [data-slot="trend-indicator"]',
    )
  const { rerender } = render(
    <ProductivityWidget3 change={0.1} data={data} title="Tasks" />,
  )
  expect(trend()).not.toBeNull()

  rerender(
    <ProductivityWidget3
      action={<button type="button">Year</button>}
      change={0.1}
      data={data}
      title="Tasks"
    />,
  )
  expect(trend()).not.toBeNull()
})

test('onCopy runs after the link is in the clipboard, never when it fails', async () => {
  const onCopy = mock()
  const click = () =>
    act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy link' }))
    })
  render(
    <ProductivityWidget4
      {...meeting}
      joinHref="https://meet.example.com/a"
      joinText="meet.example.com/a"
      onCopy={onCopy}
    />,
  )

  copy(() => Promise.reject(new Error('denied')))
  await click()
  expect(onCopy).not.toHaveBeenCalled()

  copy(() => Promise.resolve())
  await click()
  expect(onCopy).toHaveBeenCalledTimes(1)
  expect(onCopy).toHaveBeenCalledWith('https://meet.example.com/a')
})

test('an event without a link has a timeline and nothing to join', () => {
  render(<ProductivityWidget4 {...meeting} />)

  expect(
    screen.getByRole('img', { name: '1:30 PM – 3:00 PM' }).textContent,
  ).toBe('1:00 PM1:30 PM3:00 PM3:30 PM')
  expect(screen.queryByRole('link')).toBeNull()
  expect(screen.queryByRole('button')).toBeNull()
})

test('the progress of a project is its done subtasks until it is passed', () => {
  const subtasks = [
    { done: true, id: 'a', label: 'Interview' },
    { done: false, id: 'b', label: 'Wireframe' },
  ]
  const now = () =>
    screen
      .getByRole('meter', { name: 'Progress' })
      .getAttribute('aria-valuenow')
  const { rerender } = render(
    <ProductivityWidget2 subtasks={subtasks} title="Website" />,
  )
  expect(now()).toBe('50')

  rerender(
    <ProductivityWidget2 progress={0.9} subtasks={subtasks} title="Website" />,
  )
  expect(now()).toBe('90')
})

test('subtasks are read-only without onSubtaskToggle', () => {
  const subtasks = [{ done: false, id: 'a', label: 'Interview' }]
  const readOnly = () =>
    screen
      .getByRole('checkbox', { name: 'Interview' })
      .getAttribute('aria-readonly')
  const { rerender } = render(
    <ProductivityWidget2 subtasks={subtasks} title="Website" />,
  )
  expect(readOnly()).toBe('true')

  rerender(
    <ProductivityWidget2
      onSubtaskToggle={() => {}}
      subtasks={subtasks}
      title="Website"
    />,
  )
  expect(readOnly()).not.toBe('true')
})

test('the agenda lists only the events of the selected day', () => {
  const events = [
    { date: '2026-04-15', id: 'gym', title: 'Gym' },
    { date: '2026-04-17', id: 'review', title: 'Review' },
  ]
  const { rerender } = render(
    <ProductivityWidget1
      events={events}
      selected={new Date(2026, 3, 17)}
      title="Agenda"
    />,
  )
  expect(
    within(
      screen.getByRole('list', { name: 'Events of the day' }),
    ).getAllByRole('listitem'),
  ).toHaveLength(1)
  expect(screen.getByText('Review')).toBeTruthy()

  rerender(
    <ProductivityWidget1
      events={events}
      selected={new Date(2026, 3, 16)}
      title="Agenda"
    />,
  )
  expect(screen.getByText('No events')).toBeTruthy()
})

test('every clock shows the instant of now in its own time zone', () => {
  render(
    <ProductivityWidget5
      clocks={[
        { id: 'paris', label: 'Paris', timeZone: 'Europe/Paris' },
        { id: 'london', label: 'London', timeZone: 'Europe/London' },
      ]}
      now={new Date('2026-10-02T20:11:20Z')}
      showSeconds={false}
    />,
  )

  expect(screen.getByRole('region', { name: 'Clocks' }).textContent).toMatch(
    /^10:11\sPMParis9:11\sPMLondon$/,
  )
})

test('without now the clocks follow the time', async () => {
  const clock = [{ id: 'utc', label: 'UTC', timeZone: 'UTC' }]
  setSystemTime(new Date('2026-10-02T20:11:20Z'))
  try {
    render(<ProductivityWidget5 clocks={clock} />)
    const time = () => document.querySelector('time')?.dateTime
    expect(time()).toBe('2026-10-02T20:11:20.000Z')

    setSystemTime(new Date('2026-10-02T20:12:00Z'))
    await act(() => Bun.sleep(1100))
    expect(time()).toBe('2026-10-02T20:12:00.000Z')
  } finally {
    setSystemTime()
  }
})

test('an event is named by its title, with the countdown under it', () => {
  render(<ProductivityWidget4 {...meeting} description="In 30 minutes" />)

  const event = screen.getByRole('region', { name: 'Product meeting' })
  expect(
    event.querySelector('[data-slot="card-description"]')?.textContent,
  ).toBe('In 30 minutes')
})

test.each([
  ['ProductivityWidget6', ProductivityWidget6, 'card'],
  ['ProductivityWidget7', ProductivityWidget7, 'frame'],
] as const)('%s draws each meeting on its own surface', (_, Block, variant) => {
  render(
    <Block
      meetings={[
        { duration: '30 min', id: 'sprint', time: '09:00', title: 'Sprint' },
      ]}
    />,
  )

  expect(
    screen.getByRole('region', { name: 'Sprint' }).getAttribute('data-variant'),
  ).toBe(variant)
})

test('a meeting closes with its tag, then its people, even with nothing to join', () => {
  render(
    <ProductivityWidget6
      meetings={[
        {
          duration: '30 min',
          id: 'sprint',
          people: [{ id: 'ana', label: 'Ana Martins' }],
          tag: { label: 'Client' },
          time: '09:00',
          title: 'Sprint',
        },
      ]}
    />,
  )

  expect(document.querySelector('[data-slot="card-footer"]')?.textContent).toBe(
    'ClientAM',
  )
  expect(screen.queryByRole('button')).toBeNull()
})

test('each meeting is joined by its own id', () => {
  const onJoin = mock()
  render(
    <ProductivityWidget6
      meetings={[
        { duration: '30 min', id: 'sprint', time: '09:00', title: 'Sprint' },
        { duration: '90 min', id: 'budget', time: '11:30', title: 'Budget' },
      ]}
      onJoin={onJoin}
    />,
  )

  expect(screen.getByRole('region', { name: 'Sprint' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Join meeting Budget' }))
  expect(onJoin).toHaveBeenCalledTimes(1)
  expect(onJoin).toHaveBeenCalledWith('budget')
})

test.each([
  [
    'ProductivityWidget1',
    (state: object) => (
      <ProductivityWidget1 events={[]} title="Title" {...state} />
    ),
  ],
  [
    'ProductivityWidget2',
    (state: object) => <ProductivityWidget2 title="Title" {...state} />,
  ],
  [
    'ProductivityWidget3',
    (state: object) => (
      <ProductivityWidget3 data={[]} title="Title" {...state} />
    ),
  ],
  [
    'ProductivityWidget4',
    (state: object) => <ProductivityWidget4 title="Title" {...state} />,
  ],
  [
    'ProductivityWidget5',
    (state: object) => <ProductivityWidget5 clocks={[]} {...state} />,
  ],
  [
    'ProductivityWidget6',
    (state: object) => <ProductivityWidget6 meetings={[]} {...state} />,
  ],
  [
    'ProductivityWidget7',
    (state: object) => <ProductivityWidget7 meetings={[]} {...state} />,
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

test('people past max fold into a count named after them', () => {
  render(
    <ProductivityWidget2
      people={[
        { id: 'ana', label: 'Ana Martins' },
        { fallback: 'G', id: 'gabriel', label: 'Gabriel Melo' },
        { id: 'marina', label: 'Marina Souza' },
        { id: 'cris', label: 'Cris Lopes' },
        { id: 'dani', label: 'Dani Reis' },
      ]}
      title="Website"
    />,
  )
  const avatars = within(
    screen.getByRole('group', { name: 'People' }),
  ).getAllByRole('img')

  expect(
    avatars.map((avatar) => [
      avatar.getAttribute('aria-label'),
      avatar.textContent,
    ]),
  ).toEqual([
    ['Ana Martins', 'AM'],
    ['Gabriel Melo', 'G'],
    ['Marina Souza', 'MS'],
    ['Cris Lopes, Dani Reis', '+2'],
  ])
})
