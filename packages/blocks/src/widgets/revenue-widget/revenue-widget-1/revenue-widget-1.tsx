import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import { List } from '@tc96/patterns/list/composition/list/list'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { widgetLoadState } from '../../shared/load-state'
import { defaultRevenueWidget1Labels } from './labels'
import { RevenueWidget1Skeleton } from './revenue-widget-1-skeleton'
import type { RevenueWidget1Props, RevenueWidget1Range } from './types'

const defaultRanges: RevenueWidget1Range[] = ['7d', '30d', '12m']

/** Ranked leaderboard in a `Widget` with a range select in its header: an ordered list where each `List` row shows its rank, an `Amount` and the share of the total. Composes `Widget`, `Select`, `List`, `Amount` and `StateSurface`. It never fetches: the app owns the range and passes the entries for it. Loading, error and empty are its own; the precedence is `pending`, then `error`, then empty. */
export function RevenueWidget1({
  error,
  onRetry,
  pending,
  className,
  currency = 'BRL',
  entries,
  labels: labelsProp,
  locale: localeProp,
  onRangeChange,
  range,
  ranges = defaultRanges,
}: Readonly<RevenueWidget1Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultRevenueWidget1Labels, ...labelsProp }
  const loadState = widgetLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <RevenueWidget1Skeleton label={labels.loading} />,
  })
  const items = ranges.map((value) => ({
    label: labels.ranges[value],
    value,
  }))

  return (
    <Widget
      action={
        <Select
          items={items}
          onValueChange={(next) => {
            if (next) onRangeChange?.(next as RevenueWidget1Range)
          }}
          value={range}
        >
          <SelectTrigger aria-label={labels.range} className="w-48" size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      }
      className={className}
      title={labels.title}
    >
      {loadState ??
        (entries.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          <ol className="grid list-none gap-2">
            {entries.map((entry, index) => (
              <li
                className="flex items-center gap-3"
                data-entry={entry.id}
                key={entry.id}
              >
                <span className="w-6 shrink-0 text-center font-medium text-muted-foreground text-sm tabular-nums">
                  <span aria-hidden="true">{index + 1}</span>
                  <span className="sr-only">{labels.rank(index + 1)}</span>
                </span>
                <List
                  actions={
                    <span className="flex items-center gap-3 text-sm">
                      <Amount
                        className="font-medium"
                        format={{ currency, locale, style: 'currency' }}
                        value={entry.amount}
                      />
                      <span
                        className="w-12 text-end text-muted-foreground tabular-nums"
                        data-slot="revenue-widget-1-share"
                      >
                        {formatAmount(entry.share, {
                          locale,
                          maximumFractionDigits: 1,
                          style: 'percent',
                        })}
                      </span>
                    </span>
                  }
                  icon={
                    entry.icon ?? (
                      <span className="font-medium text-xs">
                        {getInitials(entry.name)}
                      </span>
                    )
                  }
                  title={entry.name}
                />
              </li>
            ))}
          </ol>
        ))}
    </Widget>
  )
}
