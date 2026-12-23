import { Calendar1 } from '@tc96/blocks/data/calendar/calendar-1'
import { PageFrame, Text } from '@tc96/ui/web'
import {
  calendarDefinition,
  calendarNow,
  calendarTimeZone,
  useCalendar,
} from './use-calendar.ts'

export function PageCalendar() {
  const calendar = useCalendar()

  return (
    <PageFrame
      header={
        <>
          <Text render={<h1 />} size="lg" weight="semibold">
            Agenda
          </Text>
          {calendar.writeFailed ? (
            <Text foreground="destructive" role="alert" size="sm">
              Não foi possível salvar a mudança. Tente de novo.
            </Text>
          ) : null}
        </>
      }
    >
      <Calendar1
        anchor={calendar.anchor}
        definition={calendarDefinition}
        error={calendar.error}
        now={calendarNow}
        onAction={calendar.onAction}
        onAnchorChange={calendar.onAnchorChange}
        onPeriodChange={calendar.onPeriodChange}
        owners={calendar.owners}
        pending={calendar.pending}
        period={calendar.period}
        records={calendar.records}
        timeZone={calendarTimeZone}
      />
    </PageFrame>
  )
}
