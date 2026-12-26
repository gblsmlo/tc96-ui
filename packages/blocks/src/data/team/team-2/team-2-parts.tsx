import { resolveInitials } from '@tc96/core/helpers/initials'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Meter, MeterIndicator, MeterTrack } from '@tc96/primitives/meter'
import { cn } from '@tc96/utils'
import { team2Definition } from './team-2-definition'
import type { TeamWorkloadPartsOptions, WorkloadWeek } from './types'

const isOver = ({ capacity, planned }: WorkloadWeek, overFrom: number) =>
  capacity === 0 ? planned > 0 : planned / capacity > overFrom

const written = (hours: number, locale: string) =>
  new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(hours)

export const team2Parts = defineCollectionParts<
  typeof team2Definition,
  TeamWorkloadPartsOptions
>(team2Definition, {
  cells: {
    member: ({ record }) => (
      <div className="flex min-w-0 items-center gap-2.5">
        <Avatar aria-hidden="true">
          {record.person.imageUrl ? (
            <AvatarImage alt="" src={record.person.imageUrl} />
          ) : null}
          <AvatarFallback>{resolveInitials(record.person)}</AvatarFallback>
        </Avatar>
        <div className="grid min-w-0">
          <span className="truncate font-medium leading-5">{record.name}</span>
          <span
            className={cn(
              'truncate text-xs',
              record.timeOff ? 'text-info-foreground' : 'text-muted-foreground',
            )}
          >
            {record.timeOff ?? record.role}
          </span>
        </div>
      </div>
    ),
    load: ({ labels, locale, options, record, texts }) => {
      const week = record.weeks[0]
      if (!week) return null
      const over = isOver(week, options.overFrom)
      const room = week.capacity - week.planned
      const hours = texts.hours
        .replace('{planned}', written(week.planned, locale))
        .replace('{capacity}', written(week.capacity, locale))
      const left = (room < 0 ? texts.over : texts.room).replace(
        '{hours}',
        written(Math.abs(room), locale),
      )
      return (
        <div className="grid w-full max-w-48 gap-1.5" data-over={over}>
          <Meter
            aria-label={labels.columns.load}
            getAriaValueText={() => `${hours}, ${left}`}
            max={Math.max(week.capacity, week.planned, 1)}
            value={week.planned}
          >
            <MeterTrack>
              <MeterIndicator className={cn(over && 'bg-destructive')} />
            </MeterTrack>
          </Meter>
          <span
            aria-hidden="true"
            className={cn(
              'text-xs tabular-nums',
              over
                ? 'font-medium text-destructive-foreground'
                : 'text-muted-foreground',
            )}
          >
            {left}
          </span>
        </div>
      )
    },
    weeks: ({ locale, options, record, texts }) => (
      <ul className="flex gap-1.5">
        {record.weeks.slice(1).map((week) => {
          const over = isOver(week, options.overFrom)
          return (
            <li
              className={cn(
                'grid min-w-16 rounded-md border px-2 py-1 text-xs tabular-nums',
                over
                  ? 'border-destructive/32 bg-destructive/8 text-destructive-foreground'
                  : 'bg-muted/40',
              )}
              data-over={over}
              key={week.id}
            >
              <span className="sr-only">
                {texts.week
                  .replace('{week}', week.label)
                  .replace('{planned}', written(week.planned, locale))
                  .replace('{capacity}', written(week.capacity, locale))}
              </span>
              <span aria-hidden="true">{week.label}</span>
              <span aria-hidden="true" className="font-medium">
                {written(week.planned, locale)}/{written(week.capacity, locale)}
              </span>
            </li>
          )
        })}
      </ul>
    ),
    unestimated: ({ record }) => (
      <span
        className={cn(
          'tabular-nums',
          record.unestimated > 0
            ? 'text-warning-foreground'
            : 'text-muted-foreground',
        )}
      >
        {record.unestimated}
      </span>
    ),
  },
  options: { overFrom: 1 },
})
