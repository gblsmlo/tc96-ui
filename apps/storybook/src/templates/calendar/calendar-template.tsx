import {
  Calendar1,
  type CalendarEntry,
  type CalendarPeriod,
  calendarWindow,
} from '@tc96/blocks/data/calendar/calendar-1'
import { useState } from 'react'
import {
  calendarAnchor,
  calendarNow,
  calendarTimeZone,
  entries,
  entriesBetween,
  owners,
} from '../../blocks/data/calendar/fixtures/calendar-1'

export interface CalendarTemplateProps {
  defaultPeriod?: CalendarPeriod
  loading?: boolean
}

export function CalendarTemplate({
  defaultPeriod = 'week',
  loading = false,
}: Readonly<CalendarTemplateProps>) {
  const [records, setRecords] = useState<readonly CalendarEntry[]>(entries)
  const [anchor, setAnchor] = useState(calendarAnchor)
  const [period, setPeriod] = useState<CalendarPeriod>(defaultPeriod)
  const { from, to } = calendarWindow(anchor, period, calendarTimeZone)

  return (
    <Calendar1
      anchor={anchor}
      now={calendarNow}
      onAction={(action) => {
        if (action.type !== 'event' || action.event !== 'reschedule') return
        const change = action.payload
        setRecords((current) =>
          current.map((entry) =>
            entry.id === change.recordKey
              ? {
                  ...entry,
                  allDay: change.isAllDay,
                  end: change.end ? change.end.toISOString() : null,
                  start: change.start.toISOString(),
                }
              : entry,
          ),
        )
      }}
      onAnchorChange={setAnchor}
      onPeriodChange={setPeriod}
      owners={owners}
      pending={loading}
      period={period}
      records={entriesBetween([...records], from, to)}
      timeZone={calendarTimeZone}
    />
  )
}
