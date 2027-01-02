import { afterEach, expect, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, render } = await import('@testing-library/react')
const { renderToString } = await import('react-dom/server')
const { CalendarView } = await import('./calendar-view')

afterEach(cleanup)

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

const HOUR_PX = 48

type ScrollProps = Partial<
  Pick<
    Parameters<typeof CalendarView>[0],
    'anchor' | 'initialScroll' | 'mode' | 'now' | 'timeZone'
  >
>

const scrollView = (props: ScrollProps) => (
  <CalendarView
    anchor={new Date('2026-10-14T12:00:00.000Z')}
    collection={{
      getKey: () => '',
      getLabel: () => '',
      groupings: [],
      records: [],
    }}
    getRecordSchedule={() => null}
    mode="week"
    now={new Date('2026-10-14T20:30:00.000Z')}
    renderRecord={() => null}
    timeZone="UTC"
    {...props}
  />
)

const scrolledHour = (container: HTMLElement) =>
  (container.querySelector(
    '[data-slot="calendar-time-grid"] [data-slot="scroll-area-viewport"]',
  )?.scrollTop ?? Number.NaN) / HOUR_PX

test.each<[string, number, ScrollProps]>([
  ['07:00 by default', 7, {}],
  ['the given hour', 9.5, { initialScroll: 9.5 }],
  ['midnight', 0, { initialScroll: 0 }],
  ['one hour before now', 19.5, { initialScroll: 'now' }],
  [
    'one hour before now in the time zone of the view',
    16.5,
    { initialScroll: 'now', timeZone: 'America/Sao_Paulo' },
  ],
  [
    'midnight when now is in the first hour',
    0,
    { initialScroll: 'now', now: new Date('2026-10-14T00:20:00.000Z') },
  ],
  [
    '07:00 when today is not in the period',
    7,
    { initialScroll: 'now', now: new Date('2026-11-14T20:30:00.000Z') },
  ],
  ['one hour before now in a day', 19.5, { initialScroll: 'now', mode: 'day' }],
])('the time grid opens at %s', (_name, hour, props) => {
  expect(scrolledHour(render(scrollView(props)).container)).toBe(hour)
})

test('the scroll stays where the person left it as the clock moves', () => {
  const { container, rerender } = render(scrollView({ initialScroll: 'now' }))
  rerender(
    scrollView({
      initialScroll: 'now',
      now: new Date('2026-10-14T21:30:00.000Z'),
    }),
  )

  expect(scrolledHour(container)).toBe(19.5)
})
