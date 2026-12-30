import { parseCalendarDateKey } from '@tc96/core/helpers/calendar-date'
import { formatDate } from '@tc96/core/helpers/date'
import { Sparkline } from '@tc96/patterns/charts/sparkline'
import {
  Meter,
  MeterFooter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import type { ReactNode } from 'react'
import { share } from './share'
import { StatDays } from './stat-days'
import { StatLegend } from './stat-legend'
import { StatSplit } from './stat-split'
import type {
  SummaryDay,
  SummaryNextValue,
  SummaryProgressValue,
  SummaryStat,
  SummaryStatValue,
  SummaryTone,
} from './summary-schema'

const toneClassName: Record<SummaryTone, string> = {
  danger: 'bg-destructive',
  light: 'bg-muted-foreground/25',
  neutral: 'bg-muted-foreground/40',
  solid: 'bg-muted-foreground',
  strong: 'bg-muted-foreground/60',
  success: 'bg-success',
  warning: 'bg-warning',
}

const dayStatus = {
  bad: { className: 'bg-destructive', height: 50 },
  good: { className: 'bg-success', height: 100 },
}

export interface AnyStatValue extends SummaryStatValue {
  readonly days?: readonly SummaryDay[]
  readonly history?: readonly number[]
  readonly next?: SummaryNextValue
  readonly parts?: Readonly<Record<string, number>>
  readonly progress?: SummaryProgressValue
}

export function statDrawing(
  stat: SummaryStat,
  { days = [], history = [], next, parts = {}, progress }: AnyStatValue,
  {
    locale,
    today,
    write,
  }: { locale?: string; today: string; write: (value: number) => string },
): ReactNode {
  const partValue = (id: string) => parts[id] ?? 0

  switch (stat.kind) {
    case 'trend':
      return history.length > 1 ? (
        <Sparkline height={48} points={history} />
      ) : null
    case 'days': {
      const largest = Math.max(0, ...days.map((day) => day.value ?? 0))
      return (
        <StatDays
          days={days.map((day) => ({
            date: day.date,
            height: share(day.value ?? 0, largest),
            text: day.value === null ? (stat.noValue ?? '') : write(day.value),
            ...(day.value === null
              ? { className: toneClassName.neutral }
              : day.status && dayStatus[day.status]),
          }))}
          locale={locale}
          today={today}
        />
      )
    }
    case 'split': {
      const legend = stat.parts.flatMap(({ id, label, tone }) =>
        label
          ? {
              className: toneClassName[tone],
              id,
              label,
              value: write(partValue(id)),
            }
          : [],
      )
      return (
        <div className="grid h-12 content-center gap-2">
          <StatSplit
            parts={stat.parts.map(({ id, tone }) => ({
              className: toneClassName[tone],
              id,
              value: partValue(id),
            }))}
          />
          {legend.length > 0 ? <StatLegend items={legend} /> : null}
        </div>
      )
    }
    case 'compare': {
      const largest = Math.max(1, ...stat.parts.map(({ id }) => partValue(id)))
      return (
        <div className="grid min-h-20 content-between gap-3">
          {stat.parts.map(({ id, label, tone }) => (
            <Meter
              className="gap-1"
              getAriaValueText={() => write(partValue(id))}
              key={id}
              max={largest}
              value={partValue(id)}
            >
              <MeterFooter>
                <MeterLabel variant="caption">{label}</MeterLabel>
                <MeterValue variant="caption">
                  {() => write(partValue(id))}
                </MeterValue>
              </MeterFooter>
              <MeterTrack>
                <MeterIndicator className={toneClassName[tone]} />
              </MeterTrack>
            </Meter>
          ))}
        </div>
      )
    }
    case 'list':
      return (
        <dl className="m-0 grid h-12 content-center gap-0.5 text-sm">
          {stat.parts.map(({ id, label }) => (
            <div className="flex justify-between gap-2" key={id}>
              <dt className="truncate text-muted-foreground">{label}</dt>
              <dd className="m-0 font-medium tabular-nums">
                {write(partValue(id))}
              </dd>
            </div>
          ))}
        </dl>
      )
    case 'progress':
      return progress ? (
        <div className="grid h-12 content-center">
          <Meter
            aria-label={stat.progressLabel}
            getAriaValueText={() => write(progress.value)}
            value={share(progress.value, progress.max)}
          >
            <MeterTrack>
              <MeterIndicator
                className={progress.alert ? 'bg-destructive' : 'bg-chart-1'}
              />
            </MeterTrack>
          </Meter>
        </div>
      ) : null
    case 'next': {
      if (!next) return null
      const date = next.date ? parseCalendarDateKey(next.date) : null
      return (
        <div className="grid h-12 content-center gap-0.5 text-sm">
          {stat.nextLabel || date ? (
            <p className="flex justify-between gap-2 text-muted-foreground">
              <span>{stat.nextLabel}</span>
              {date ? (
                <time dateTime={next.date}>
                  {formatDate(date, 'weekdayDay', locale ? { locale } : {})}
                </time>
              ) : null}
            </p>
          ) : null}
          <p className="truncate">{next.name}</p>
        </div>
      )
    }
  }
}
