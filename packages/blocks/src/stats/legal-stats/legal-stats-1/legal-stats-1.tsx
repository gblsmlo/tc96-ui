import { CalendarBlankIcon, NewspaperIcon } from '@phosphor-icons/react'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Meter, MeterIndicator, MeterTrack } from '@tc96/primitives/meter'
import type { ReactElement } from 'react'
import { share } from '../../shared/share'
import { StatCaption } from '../../shared/stat-caption'
import { StatCard } from '../../shared/stat-card'
import { StatDays } from '../../shared/stat-days'
import { StatSplit } from '../../shared/stat-split'
import { StatsRow } from '../../shared/stats-row'
import { hearingTime } from './hearing-time'
import { defaultLegalStats1Labels } from './labels'
import type { LegalStats1Props, LegalStats1Summary } from './types'

const CaseIcon = propertyIcons.case
const DueIcon = propertyIcons.due

/** Row of four legal stats: deadlines of the next business days, publications to handle, hearings of the week and active cases. */
export function LegalStats1({
  labels: labelsProp,
  locale,
  summary,
  timeZone,
  ...props
}: Readonly<LegalStats1Props>): ReactElement {
  const labels = { ...defaultLegalStats1Labels, ...labelsProp }
  const countFormat: AmountFormatOptions = {
    style: 'decimal',
    ...(locale ? { locale } : {}),
  }
  const write = (count: number) => formatAmount(count, countFormat)

  function cards({
    cases,
    deadlines,
    hearings,
    publications,
    today,
  }: LegalStats1Summary): ReactElement {
    const busiestDay = Math.max(0, ...deadlines.days.map((day) => day.count))
    const withNextAction = Math.max(0, cases.active - cases.withoutNextAction)

    return (
      <>
        <StatCard
          format={countFormat}
          icon={<DueIcon />}
          id="deadlines"
          label={labels.deadlines(deadlines.days.length)}
          value={deadlines.days.reduce((sum, day) => sum + day.count, 0)}
          caption={
            <StatCaption
              alert={deadlines.overdue > 0}
              value={write(deadlines.overdue)}
            >
              {labels.overdue(deadlines.overdue)}
            </StatCaption>
          }
        >
          <StatDays
            days={deadlines.days.map((day) => ({
              date: day.date,
              height: share(day.count, busiestDay),
              text: write(day.count),
            }))}
            locale={locale}
            today={today}
          />
        </StatCard>
        <StatCard
          format={countFormat}
          icon={<NewspaperIcon />}
          id="publications"
          label={labels.publications}
          value={
            publications.arrivedToday + publications.waiting + publications.late
          }
          caption={
            <StatCaption
              alert={publications.late > 0}
              value={write(publications.late)}
            >
              {labels.late(publications.late)}
            </StatCaption>
          }
        >
          <div className="grid h-12 content-center gap-2">
            <StatSplit
              parts={[
                {
                  className: 'bg-muted-foreground/25',
                  id: 'arrived-today',
                  value: publications.arrivedToday,
                },
                {
                  className: 'bg-muted-foreground/60',
                  id: 'waiting',
                  value: publications.waiting,
                },
                {
                  className: 'bg-destructive',
                  id: 'late',
                  value: publications.late,
                },
              ]}
            />
            <div className="flex flex-wrap gap-x-3 text-muted-foreground text-xs">
              <span className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-xs bg-muted-foreground/25"
                />
                <span>
                  {write(publications.arrivedToday)} {labels.arrivedToday}
                </span>
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-xs bg-muted-foreground/60"
                />
                <span>
                  {write(publications.waiting)} {labels.waiting}
                </span>
              </span>
            </div>
          </div>
        </StatCard>
        <StatCard
          format={countFormat}
          icon={<CalendarBlankIcon />}
          id="hearings"
          label={labels.hearings}
          value={hearings.count}
          caption={
            hearings.next ? (
              <StatCaption
                value={
                  <time dateTime={hearings.next.startsAt}>
                    {hearingTime(hearings.next.startsAt, today, {
                      locale,
                      timeZone,
                    })}
                  </time>
                }
              >
                {labels.nextHearing}
              </StatCaption>
            ) : (
              <StatCaption>{labels.noHearing}</StatCaption>
            )
          }
        >
          {hearings.next ? (
            <p className="grid h-12 content-center text-sm">
              <span className="truncate">{hearings.next.place}</span>
            </p>
          ) : null}
        </StatCard>
        <StatCard
          format={countFormat}
          icon={<CaseIcon />}
          id="cases"
          label={labels.cases}
          value={cases.active}
          caption={
            <StatCaption
              alert={cases.withoutNextAction > 0}
              value={write(cases.withoutNextAction)}
            >
              {labels.withoutNextAction}
            </StatCaption>
          }
        >
          <div className="grid h-12 content-center">
            <Meter
              aria-label={labels.withNextAction}
              getAriaValueText={() => write(withNextAction)}
              max={Math.max(1, cases.active)}
              value={withNextAction}
            >
              <MeterTrack>
                <MeterIndicator className="bg-chart-1" />
              </MeterTrack>
            </Meter>
          </div>
        </StatCard>
      </>
    )
  }

  return (
    <StatsRow data-block="legal-stats-1" labels={labels} {...props}>
      {summary ? cards(summary) : null}
    </StatsRow>
  )
}
