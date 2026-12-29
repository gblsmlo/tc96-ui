import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { TimesheetWidget1 } = await import('./timesheet-widget-1')
const { TimesheetWidget2 } = await import('./timesheet-widget-2')
const { TimesheetWidget3 } = await import('./timesheet-widget-3')
const { TimesheetWidget4 } = await import('./timesheet-widget-4')
const { parseDuration } = await import('./shared/duration')

afterEach(cleanup)

const projects = [{ id: 'portal', label: 'Portal' }]
const entry = {
  day: '2026-12-10',
  description: 'Checkout',
  id: 'a',
  minutes: 90,
  projectId: 'portal',
}
const tenMinutesAgo = () => new Date(Date.now() - 600_000)

function day(props: Partial<Parameters<typeof TimesheetWidget1>[0]> = {}) {
  const calls = {
    onEntryAdd: mock(),
    onEntryChange: mock(),
    onEntryRemove: mock(),
    onTimerStart: mock(),
    onTimerStop: mock(),
  }
  render(
    <TimesheetWidget1
      entries={[entry]}
      projects={projects}
      title="Hours"
      today="2026-12-10"
      weekStart="2026-12-07"
      {...calls}
      {...props}
    />,
  )
  return calls
}

test('a duration is read in the ways a person writes it', () => {
  const read = ['1:30', '1h30', '1h30min', '90min', '90', '1.5', '1,5', '1.5h']
  for (const text of read) expect(parseDuration(text)).toBe(90)
  expect(parseDuration('')).toBe(0)
  for (const text of ['abc', '1:75', '25h', '-1'])
    expect(parseDuration(text)).toBeNull()
})

test('an empty duration starts the timer and a typed one is logged on the day', () => {
  const calls = day()
  fireEvent.change(screen.getByLabelText('What are you working on?'), {
    target: { value: ' Review ' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Start' }))
  expect(calls.onTimerStart).toHaveBeenCalledWith({
    description: 'Review',
    projectId: 'portal',
  })

  fireEvent.click(screen.getByRole('button', { name: /December 8/ }))
  fireEvent.change(screen.getByLabelText('Duration'), {
    target: { value: '1h30' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Log' }))
  expect(calls.onEntryAdd).toHaveBeenCalledWith({
    day: '2026-12-08',
    description: '',
    minutes: 90,
    projectId: 'portal',
  })
})

test('a duration that cannot be read says how to write it and is not logged', () => {
  day()
  fireEvent.change(screen.getByLabelText('Duration'), {
    target: { value: 'abc' },
  })
  expect(screen.getByRole('alert').textContent).toContain('1:30')
  expect(
    screen.getByRole('button', { name: 'Log' }).hasAttribute('disabled'),
  ).toBe(true)
})

test('stopping the timer reports what it measured for today, on any day', () => {
  const calls = day({
    timer: {
      description: 'Checkout',
      projectId: 'portal',
      startedAt: tenMinutesAgo(),
    },
  })
  fireEvent.click(screen.getByRole('button', { name: /December 8/ }))
  fireEvent.click(screen.getByRole('button', { name: 'Stop' }))
  expect(calls.onTimerStop).toHaveBeenCalledWith({
    day: '2026-12-10',
    description: 'Checkout',
    minutes: 10,
    projectId: 'portal',
  })
})

test('clearing the duration removes the entry, and undo adds it back', () => {
  const calls = day()
  const field = screen.getByLabelText('Duration of Checkout')
  fireEvent.change(field, { target: { value: '2' } })
  fireEvent.blur(field)
  expect(calls.onEntryChange).toHaveBeenCalledWith('a', 120)

  fireEvent.change(field, { target: { value: '' } })
  fireEvent.blur(field)
  expect(calls.onEntryRemove).toHaveBeenCalledWith('a')
  fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
  const { id: _, ...restored } = entry
  expect(calls.onEntryAdd).toHaveBeenCalledWith(restored)
})

test('a sent week is read only', () => {
  day({ submitted: true })
  expect(screen.queryByRole('textbox')).toBeNull()
  cleanup()

  render(
    <TimesheetWidget2
      activities={[
        {
          id: 'checkout',
          label: 'Checkout',
          minutes: { '2026-12-07': 60 },
          projectId: 'portal',
        },
      ]}
      onMinutesChange={mock()}
      onWeekReopen={mock()}
      projects={projects}
      submitted
      title="Week"
      weekStart="2026-12-07"
    />,
  )
  expect(screen.queryByRole('textbox')).toBeNull()
  expect(screen.getByText('Submitted')).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Reopen' })).toBeTruthy()
})

test('the grid adds the rows and the days, and reports the cell that changes', () => {
  const onMinutesChange = mock()
  render(
    <TimesheetWidget2
      activities={[
        {
          id: 'checkout',
          label: 'Checkout',
          minutes: { '2026-12-07': 60, '2026-12-08': 90 },
          projectId: 'portal',
        },
        {
          id: 'meeting',
          label: 'Meeting',
          minutes: { '2026-12-07': 30 },
          projectId: 'portal',
        },
      ]}
      onMinutesChange={onMinutesChange}
      projects={projects}
      title="Week"
      weekStart="2026-12-07"
    />,
  )
  expect(
    screen.getByRole('row', { name: /Total of the day/ }).textContent,
  ).toBe('Total of the day1:301:30–––––3:00')

  const cell = screen.getByLabelText('Checkout, Monday, December 7')
  cell.focus()
  fireEvent.change(cell, { target: { value: '2' } })
  fireEvent.keyDown(cell, { key: 'Enter' })
  expect(onMinutesChange).toHaveBeenCalledTimes(1)
  expect(onMinutesChange).toHaveBeenCalledWith({
    activityId: 'checkout',
    day: '2026-12-07',
    minutes: 120,
  })
  expect(document.activeElement).toBe(
    screen.getByLabelText('Meeting, Monday, December 7'),
  )
})

test('the task card adds its days and measures them against the estimate', () => {
  render(
    <TimesheetWidget3
      days={[
        { day: '2026-12-10', minutes: 95 },
        { day: '2026-12-08', minutes: 300 },
      ]}
      estimate={720}
      onLog={mock()}
      title="Time"
      today="2026-12-10"
    />,
  )
  expect(screen.getByText('6:35')).toBeTruthy()
  expect(screen.getByText('Today')).toBeTruthy()
  expect(screen.getByRole('meter').getAttribute('aria-valuetext')).toBe(
    '6:35 of 12:00 estimated',
  )
})

test('the bar pauses the running task, keeps its time, resumes it and shows one state', () => {
  const onTimerStart = mock()
  const onTimerStop = mock()
  const props = { onTimerStart, onTimerStop, task: { label: 'Checkout' } }
  const { rerender } = render(
    <TimesheetWidget4 {...props} startedAt={tenMinutesAgo()} />,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Pause Checkout' }))
  expect(onTimerStop).toHaveBeenCalledWith(10)

  rerender(<TimesheetWidget4 {...props} elapsed={600} startedAt={null} />)
  expect(screen.getByRole('timer').textContent).toBe('0:10:00')
  fireEvent.click(screen.getByRole('button', { name: 'Start Checkout' }))
  expect(onTimerStart).toHaveBeenCalledTimes(1)

  rerender(<TimesheetWidget4 {...props} error pending startedAt={null} />)
  expect(screen.getByLabelText('Loading the timer')).toBeTruthy()
  expect(screen.queryByText('Timer unavailable')).toBeNull()

  rerender(<TimesheetWidget4 {...props} startedAt={null} task={null} />)
  expect(screen.getByText('No task')).toBeTruthy()
})
