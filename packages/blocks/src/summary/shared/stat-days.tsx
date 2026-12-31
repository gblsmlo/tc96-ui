import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { parseCalendarDateKey } from '@tc96/core/helpers/calendar-date'
import { formatDate } from '@tc96/core/helpers/date'
import { cn } from '@tc96/utils'

export interface StatDay {
  className?: string
  date: string
  height: number
  text: string
}

export function StatDays({
  days,
  locale: localeProp,
  today,
}: Readonly<{
  days: readonly StatDay[]
  locale?: string | undefined
  today: string
}>) {
  const locale = useLocaleTag(localeProp)
  return (
    <ol className="m-0 flex h-12 list-none gap-1.5 p-0">
      {days.map((day) => {
        const date = parseCalendarDateKey(day.date)
        const isToday = day.date === today
        return (
          <li
            className="flex min-w-0 flex-1 flex-col gap-1"
            data-today={isToday}
            key={day.date}
          >
            <span className="sr-only">
              {date
                ? formatDate(date, 'dayFull', locale ? { locale } : {})
                : day.date}
              : {day.text}
            </span>
            <span aria-hidden="true" className="flex flex-1 items-end">
              <span
                className={cn(
                  'min-h-0.5 w-full rounded-sm',
                  isToday ? 'bg-chart-1' : 'bg-muted-foreground/40',
                  day.className,
                )}
                style={{ height: `${day.height}%` }}
              />
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'text-center text-xs leading-none tabular-nums',
                isToday
                  ? 'font-medium text-foreground'
                  : 'text-muted-foreground',
              )}
            >
              {date?.day}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
