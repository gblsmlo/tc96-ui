import { cn } from '@tc96/utils'
import { dayStates, dayText } from './deadline-days'
import type {
  RecordDialogLegal2CountedDates,
  RecordDialogLegal2Labels,
} from './types'
import { deadlineDayVariants } from './variants'

const CAPTION_ROOM = { end: 72, start: 38 }

const gapOf = (days: number) => {
  if (days > 200) return 'gap-0'
  return days > 100 ? 'gap-px' : 'gap-0.5'
}

interface DeadlineStripProps {
  dates: RecordDialogLegal2CountedDates
  first: string
  labels: RecordDialogLegal2Labels['count']
  locale: string
}

/** One bar per day, from the first date to the fatal one: tall when the day counts, low when it does not. Internal to `RecordDialogLegal2`. */
export function DeadlineStrip({
  dates,
  first,
  labels,
  locale,
}: Readonly<DeadlineStripProps>) {
  const days = dayStates(first, dates)
  const day = (date: string) => dayText(date, 'day', locale)
  const published = days.findIndex(({ date }) => date === dates.publishedOn)
  const publishedAt = ((published + 0.5) / days.length) * 100
  const showsPublished =
    publishedAt > CAPTION_ROOM.start && publishedAt < CAPTION_ROOM.end

  return (
    <div className="grid gap-1.5">
      <div
        aria-hidden
        className={cn('flex h-5 items-end', gapOf(days.length))}
        data-slot="deadline-strip"
      >
        {days.map(({ date, state }) => (
          <span
            className={deadlineDayVariants({ state })}
            data-state={state}
            key={date}
          />
        ))}
      </div>
      <div className="relative flex justify-between gap-4 text-muted-foreground text-xs tabular-nums">
        <span>{labels.captions.available(day(first))}</span>
        {showsPublished ? (
          <span
            className="absolute hidden -translate-x-1/2 sm:block"
            style={{ left: `${publishedAt}%` }}
          >
            {labels.captions.published(day(dates.publishedOn))}
          </span>
        ) : null}
        <span>{labels.captions.fatal(day(dates.fatalDate))}</span>
      </div>
    </div>
  )
}
