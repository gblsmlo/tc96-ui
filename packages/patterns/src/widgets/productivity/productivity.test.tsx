import { afterEach, expect, mock, setSystemTime, test } from 'bun:test'

await import('../test/dom')

const { act, cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const {
  AgendaWidget,
  ProjectCardWidget,
  TaskProgressWidget,
  UpcomingEventWidget,
  WorldClockWidget,
} = await import('./index')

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

test('with an action the trend moves from the header to the body', () => {
  const data = [{ label: 'Jan', value: 1 }]
  const trendIn = (slot: string) =>
    document.querySelector(
      `[data-slot="${slot}"] [data-slot="trend-indicator"]`,
    )
  const { rerender } = render(
    <TaskProgressWidget change={0.1} data={data} title="Tasks" />,
  )
  expect(trendIn('card-header')).not.toBeNull()
  expect(trendIn('card-panel')).toBeNull()

  rerender(
    <TaskProgressWidget
      action={<button type="button">Year</button>}
      change={0.1}
      data={data}
      title="Tasks"
    />,
  )
  expect(trendIn('card-header')).toBeNull()
  expect(trendIn('card-panel')).not.toBeNull()
})

test('onCopy runs after the link is in the clipboard, never when it fails', async () => {
  const onCopy = mock()
  const click = () =>
    act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy link' }))
    })
  render(
    <UpcomingEventWidget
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
  render(<UpcomingEventWidget {...meeting} />)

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
    <ProjectCardWidget subtasks={subtasks} title="Website" />,
  )
  expect(now()).toBe('50')

  rerender(
    <ProjectCardWidget progress={0.9} subtasks={subtasks} title="Website" />,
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
    <ProjectCardWidget subtasks={subtasks} title="Website" />,
  )
  expect(readOnly()).toBe('true')

  rerender(
    <ProjectCardWidget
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
    <AgendaWidget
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
    <AgendaWidget
      events={events}
      selected={new Date(2026, 3, 16)}
      title="Agenda"
    />,
  )
  expect(screen.getByText('No events')).toBeTruthy()
})

test('every clock shows the instant of now in its own time zone', () => {
  render(
    <WorldClockWidget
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
    render(<WorldClockWidget clocks={clock} />)
    const time = () => document.querySelector('time')?.dateTime
    expect(time()).toBe('2026-10-02T20:11:20.000Z')

    setSystemTime(new Date('2026-10-02T20:12:00Z'))
    await act(() => Bun.sleep(1100))
    expect(time()).toBe('2026-10-02T20:12:00.000Z')
  } finally {
    setSystemTime()
  }
})
