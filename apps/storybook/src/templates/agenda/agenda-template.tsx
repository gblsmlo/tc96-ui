import {
  Agenda,
  type AgendaEntry,
  type AgendaPeriod,
  agendaWindow,
} from '@tc96/ui/blocks/data/agenda'
import { useState } from 'react'
import {
  agendaAnchor,
  agendaNow,
  agendaTimeZone,
  entries,
  entriesBetween,
  owners,
} from '../../blocks/data/agenda/fixtures/agenda'

export interface AgendaTemplateProps {
  defaultPeriod?: AgendaPeriod
  loading?: boolean
}

export function AgendaTemplate({
  defaultPeriod = 'week',
  loading = false,
}: Readonly<AgendaTemplateProps>) {
  const [records, setRecords] = useState<readonly AgendaEntry[]>(entries)
  const [anchor, setAnchor] = useState(agendaAnchor)
  const [period, setPeriod] = useState<AgendaPeriod>(defaultPeriod)
  const { from, to } = agendaWindow(anchor, period, agendaTimeZone)

  return (
    <Agenda
      anchor={anchor}
      now={agendaNow}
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
      timeZone={agendaTimeZone}
    />
  )
}
