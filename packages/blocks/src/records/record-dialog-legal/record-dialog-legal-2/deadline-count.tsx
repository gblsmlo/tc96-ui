import { CaretDownIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import { daysOverdue, dayText, skippedReasons } from './deadline-days'
import { DeadlineStrip } from './deadline-strip'
import type {
  RecordDialogLegal2CountedDates,
  RecordDialogLegal2Labels,
} from './types'
import { recordDialogLegal2Variants } from './variants'

const offsets = [0, 1, 2, 3, 5, 10]

interface DeadlineNoticeProps {
  action: string
  children: ReactNode
  onAction: () => void
}

/** The dashed card that stands in for the count when there is none. Internal to `RecordDialogLegal2`. */
export function DeadlineNotice({
  action,
  children,
  onAction,
}: Readonly<DeadlineNoticeProps>) {
  return (
    <div className={recordDialogLegal2Variants({ part: 'notice' })}>
      <span role="status">{children}</span>
      <Button onClick={onAction} size="sm" type="button" variant="ghost">
        {action}
      </Button>
    </div>
  )
}

/** The card of a count that has not arrived, with the height of the one that will. Internal to `RecordDialogLegal2`. */
export function DeadlineCountLoading({ label }: Readonly<{ label: string }>) {
  return (
    <div className={recordDialogLegal2Variants({ part: 'card' })}>
      <span className="sr-only" role="status">
        {label}
      </span>
      <div className="flex h-19 items-start justify-between">
        <Skeleton className="h-16 w-44" />
        <Skeleton className="h-16 w-32" />
      </div>
      <Skeleton className="h-10.5 w-full" />
      <Skeleton className="h-5 w-52" />
    </div>
  )
}

interface DeadlineCountProps {
  /** True while the dates answer an earlier request and the next answer is on its way. */
  busy: boolean
  dates: RecordDialogLegal2CountedDates
  first: string
  labels: RecordDialogLegal2Labels['count']
  locale: string
  onManual: () => void
  /** Set for a custom count, whose internal date the person moves. */
  onOffsetChange?: (days: number) => void
  today: string
}

/** The dates of a deadline, large, with the days that led to them. Internal to `RecordDialogLegal2`. */
export function DeadlineCount({
  busy,
  dates,
  first,
  labels,
  locale,
  onManual,
  onOffsetChange,
  today,
}: Readonly<DeadlineCountProps>) {
  const overdue = daysOverdue(dates.fatalDate, today)
  const fatal = dayText(dates.fatalDate, 'dayLong', locale)
  const internal = dayText(dates.internalDate, 'dayLong', locale)
  const counted = labels.days(dates.countedDays, dates.regime)
  const offset = labels.offset(dates.internalOffsetDays)
  const options = offsets.includes(dates.internalOffsetDays)
    ? offsets
    : [...offsets, dates.internalOffsetDays].sort((a, b) => a - b)
  const manual = (
    <Button onClick={onManual} size="sm" type="button" variant="ghost">
      {labels.byHand}
    </Button>
  )
  const muted = recordDialogLegal2Variants({ part: 'muted' })

  return (
    <section
      aria-busy={busy || undefined}
      aria-label={labels.heading}
      className={recordDialogLegal2Variants({
        className: cn('transition-opacity', busy && 'opacity-64'),
        part: 'card',
      })}
    >
      <span className="sr-only" role="status">
        {`${labels.fatal}: ${fatal}. ${labels.internal}: ${internal}. ${counted}.`}
      </span>
      <div className="flex items-start justify-between gap-6">
        <div className="grid gap-0.5">
          <span className={muted}>{labels.fatal}</span>
          <span className="font-semibold text-2xl tracking-tight">{fatal}</span>
          <span
            className={cn(muted, overdue > 0 && 'text-destructive-foreground')}
          >
            {overdue > 0
              ? labels.overdue(overdue)
              : `${dayText(dates.fatalDate, 'weekdayLong', locale)}, ${dates.fatalDate.slice(0, 4)}`}
          </span>
        </div>
        <div className="grid justify-items-end gap-0.5 text-end">
          <span className={muted}>{labels.internal}</span>
          <span className="font-medium text-lg leading-8">{internal}</span>
          {onOffsetChange ? (
            <Menu>
              <MenuTrigger
                aria-label={`${labels.offsetLabel}: ${offset}`}
                render={
                  <Button
                    className="-me-2 -mt-1"
                    size="sm"
                    type="button"
                    variant="ghost"
                  />
                }
              >
                {offset}
                <CaretDownIcon aria-hidden />
              </MenuTrigger>
              <MenuPopup align="end">
                <MenuRadioGroup
                  onValueChange={(next) => onOffsetChange(Number(next))}
                  value={String(dates.internalOffsetDays)}
                >
                  {options.map((days) => (
                    <MenuRadioItem closeOnClick key={days} value={String(days)}>
                      {labels.offset(days)}
                    </MenuRadioItem>
                  ))}
                </MenuRadioGroup>
              </MenuPopup>
            </Menu>
          ) : (
            <span className={muted}>{offset}</span>
          )}
        </div>
      </div>
      <DeadlineStrip
        dates={dates}
        first={first}
        labels={labels}
        locale={locale}
      />
      {dates.skipped.length === 0 ? (
        <div className={recordDialogLegal2Variants({ part: 'cardFooter' })}>
          <span className={cn(muted, 'px-2')}>{counted}</span>
          {manual}
        </div>
      ) : (
        <Collapsible>
          <div className={recordDialogLegal2Variants({ part: 'cardFooter' })}>
            <CollapsibleTrigger
              render={
                <Button
                  className="data-panel-open:[&_svg]:rotate-180"
                  size="sm"
                  type="button"
                  variant="ghost"
                />
              }
            >
              {`${counted} · ${labels.skipped(dates.skipped.length)}`}
              <CaretDownIcon aria-hidden />
            </CollapsibleTrigger>
            {manual}
          </div>
          <CollapsiblePanel>
            <dl className="mt-4 grid gap-2 border-t pt-3 text-sm">
              {skippedReasons(dates.skipped, locale).map(
                ({ days, period, reason }) => (
                  <div className="flex justify-between gap-4" key={reason}>
                    <dt>
                      {reason}
                      {period ? (
                        <span className="ms-2 text-muted-foreground">
                          {period}
                        </span>
                      ) : null}
                    </dt>
                    <dd className="shrink-0 text-muted-foreground tabular-nums">
                      {labels.skippedDays(days)}
                    </dd>
                  </div>
                ),
              )}
            </dl>
          </CollapsiblePanel>
        </Collapsible>
      )}
    </section>
  )
}
