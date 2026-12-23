import { createFileRoute } from '@tanstack/react-router'
import {
  calendarEntriesQuery,
  calendarOwnersQuery,
} from '../../api/calendar.ts'
import { PageCalendar } from '../../pages/page-calendar/page-calendar.tsx'
import { initialCalendarWindow } from '../../pages/page-calendar/use-calendar.ts'

export const Route = createFileRoute('/_app/calendar')({
  component: PageCalendar,
  loader: ({ context: { queryClient } }) => {
    void queryClient.prefetchQuery(calendarEntriesQuery(initialCalendarWindow))
    void queryClient.prefetchQuery(calendarOwnersQuery)
  },
  staticData: { body: 'fill', title: 'Agenda' },
})
