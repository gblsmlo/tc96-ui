import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { calendarDateKey } from '@tc96/core/helpers/calendar-date'
import {
  formatRelativeTime,
  parseIsoDate,
  resolveTimeZone,
} from '@tc96/core/helpers/date'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import {
  Widget,
  type WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import { cn } from '@tc96/utils'
import {
  type ComponentProps,
  type ReactElement,
  type ReactNode,
  useState,
} from 'react'
import { dayTime } from './day-time'
import { StatCaption } from './stat-caption'
import { StatCard } from './stat-card'
import { type AnyStatValue, statDrawing } from './stat-drawing'
import { summaryIcons } from './summary-icons'
import type {
  SummaryCaptionDefinition,
  SummaryDefinition,
  SummaryNumberFormat,
  SummaryStat,
  SummaryText,
  SummaryValue,
} from './summary-schema'
import { SummarySkeleton } from './summary-skeleton'

interface SummaryBaseProps<S extends SummaryDefinition>
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  /** Locale and currency of the numbers and dates. */
  format?: AmountFormatOptions
  /** The current instant, which decides today; defaults to when it mounts. */
  now?: Date
  /** IANA time zone of the days; defaults to the one of the person. */
  timeZone?: string
  /** One ready value per stat of the schema; without it the row is empty. */
  value?: SummaryValue<S>
}

export interface SummaryProps<
  S extends SummaryDefinition,
> extends SummaryBaseProps<S> {
  schema: S
}

export interface SummarySubjectProps<
  S extends SummaryDefinition,
> extends SummaryBaseProps<S> {
  /** Replaces the texts or the stats; defaults to the schema of the block. */
  schema?: S
}

const gridClassName =
  'm-0 grid list-none grid-cols-1 gap-4 p-0 @lg:grid-cols-2 @5xl:grid-cols-4'

function writeText(text: SummaryText, count: number, written: string): string {
  if (typeof text === 'string') return text
  return (count === 1 ? text.one : text.other).replace('{count}', written)
}

export function Summary<S extends SummaryDefinition>({
  className,
  error = false,
  format: formatProp,
  now: nowProp,
  onRetry,
  pending = false,
  schema,
  timeZone: timeZoneProp,
  value,
  ...props
}: Readonly<SummaryProps<S>>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const [mountedAt] = useState(() => new Date())
  const now = nowProp ?? mountedAt
  const timeZone = resolveTimeZone(timeZoneProp)
  const today = toZonedDateTime(now, timeZone).date
  const locale = { locale: format.locale }
  const labels = { ...schema.labels, title: schema.title }

  const numberFormats: Record<SummaryNumberFormat, AmountFormatOptions> = {
    amount: { maximumFractionDigits: 0, ...format },
    count: { ...locale, style: 'decimal' },
    percent: { ...locale, maximumFractionDigits: 1, style: 'percent' },
  }

  function writeCaptionValue(
    caption: SummaryCaptionDefinition,
    content: number | string,
  ): string {
    if (typeof content === 'string') {
      const instant = parseIsoDate(content)
      if (!instant) return content
      return caption.format === 'relativeTime'
        ? formatRelativeTime(instant, now, format.locale)
        : dayTime(instant, today, { ...locale, timeZone })
    }
    const kind =
      caption.format === 'amount' || caption.format === 'percent'
        ? caption.format
        : 'count'
    return formatAmount(content, numberFormats[kind])
  }

  function drawCaption(
    caption: SummaryCaptionDefinition | undefined,
    content: number | string | null | undefined,
  ): ReactNode {
    if (!caption) return null
    if (content === undefined || content === null)
      return caption.empty ? <StatCaption>{caption.empty}</StatCaption> : null

    const count = typeof content === 'number' ? content : 0
    const label = writeText(
      caption.label,
      count,
      formatAmount(count, numberFormats.count),
    )
    if (caption.format === 'trend')
      return (
        <StatCaption>
          <TrendIndicator
            format={numberFormats.percent}
            value={count}
            {...(caption.directions && { labels: caption.directions })}
          />
          {label}
        </StatCaption>
      )
    const written = writeCaptionValue(caption, content)
    if (label.includes('{value}'))
      return <StatCaption>{label.replace('{value}', written)}</StatCaption>
    return (
      <StatCaption
        alert={caption.alert === true && count > 0}
        value={
          typeof content === 'string' ? (
            <time dateTime={content}>{written}</time>
          ) : (
            written
          )
        }
      >
        {label}
      </StatCaption>
    )
  }

  function drawStat(stat: SummaryStat, content: AnyStatValue): ReactElement {
    const Icon = summaryIcons[stat.icon]
    const statFormat = numberFormats[stat.format ?? 'count']
    const days = content.days?.length ?? 0

    return (
      <StatCard
        caption={drawCaption(stat.caption, content.caption)}
        format={
          stat.signed
            ? { signDisplay: 'exceptZero', ...statFormat }
            : statFormat
        }
        icon={<Icon />}
        id={stat.id}
        key={stat.id}
        label={writeText(stat.label, days, String(days))}
        noValue={stat.noValue}
        value={content.value}
      >
        {statDrawing(stat, content, {
          ...locale,
          today: calendarDateKey(today),
          write: (amount) => formatAmount(amount, statFormat),
        })}
      </StatCard>
    )
  }

  function content(): ReactElement {
    if (pending)
      return (
        <SummarySkeleton
          cards={schema.stats.map((stat) => stat.id)}
          className={gridClassName}
          label={labels.loading}
        />
      )
    if (error || !value)
      return (
        <Widget
          empty={labels.empty}
          error={error}
          labels={labels}
          onRetry={onRetry}
          title={labels.title}
        />
      )
    const values = value as Readonly<Record<string, AnyStatValue | undefined>>
    return (
      <ul aria-label={labels.title} className={gridClassName}>
        {schema.stats.map((stat) => {
          const statValue = values[stat.id]
          return statValue ? drawStat(stat, statValue) : null
        })}
      </ul>
    )
  }

  return (
    <div className={cn('@container min-w-0', className)} {...props}>
      {content()}
    </div>
  )
}
