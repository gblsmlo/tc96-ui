import { expect, test } from 'bun:test'

await import('../../test/dom')

const { renderToString } = await import('react-dom/server')
const { CalendarView } = await import('./calendar-view')

const records = [
  { id: 'meeting', start: '2026-10-12T09:00:00.000Z' },
  { id: 'deadline', start: '2026-10-13T09:00:00.000Z' },
]

const moveHandles = (
  props: Partial<Parameters<typeof CalendarView<(typeof records)[number]>>[0]>,
) => {
  const root = document.createElement('div')
  root.innerHTML = renderToString(
    <CalendarView
      anchor={new Date('2026-10-14T12:00:00.000Z')}
      collection={{
        getKey: (record) => record.id,
        getLabel: (record) => record.id,
        groupings: [],
        records,
      }}
      getRecordSchedule={(record) => ({
        end: null,
        isAllDay: false,
        start: new Date(record.start),
      })}
      labels={{ moveRecord: (label) => `Move ${label}` }}
      mode="week"
      now={new Date('2026-10-14T15:00:00.000Z')}
      renderRecord={(record) => <span data-record>{record.id}</span>}
      timeZone="UTC"
      {...props}
    />,
  )
  expect(root.querySelectorAll('[data-record]')).toHaveLength(2)
  return [...root.querySelectorAll('button')]
    .map((button) => button.getAttribute('aria-label') ?? button.textContent)
    .filter((name) => name?.startsWith('Move '))
}

test('only the records the consumer accepts get a move handle', () => {
  expect(moveHandles({ onRecordReschedule: () => true })).toEqual([
    'Move meeting',
    'Move deadline',
  ])
  expect(
    moveHandles({
      canRescheduleRecord: (record) => record.id !== 'deadline',
      onRecordReschedule: () => true,
    }),
  ).toEqual(['Move meeting'])
})

test('without onRecordReschedule no record has a move handle', () => {
  expect(moveHandles({})).toEqual([])
})
