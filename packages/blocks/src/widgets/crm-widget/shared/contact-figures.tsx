import { formatAmount } from '@tc96/core/helpers/format'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import type { ContactDealsLabels, ContactDealsProps } from './types'

/** Strip of figures over the list of items with their amounts; each one is hidden when empty. */
export function ContactFigures({
  currency = 'BRL',
  items = [],
  labels,
  locale = 'en-US',
  stats = [],
}: Readonly<
  Pick<ContactDealsProps, 'currency' | 'items' | 'locale' | 'stats'> & {
    /** Accessible names of the strip and of the list. */
    labels: Pick<ContactDealsLabels, 'items' | 'stats'>
  }
>) {
  return (
    <>
      {stats.length > 0 ? (
        <StatList
          align="center"
          aria-label={labels.stats}
          stats={stats}
          variant="muted"
        />
      ) : null}
      {items.length > 0 ? (
        <ul aria-label={labels.items} className="grid divide-y divide-dashed">
          {items.map((item) => (
            <li
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              data-item={item.id}
              key={item.id}
            >
              <IconFrame color={item.color} shape="rounded" size="sm">
                {item.icon}
              </IconFrame>
              <span className="min-w-0 flex-1 truncate text-sm">
                {item.label}
              </span>
              <span className="font-medium text-sm tabular-nums">
                {formatAmount(item.amount, {
                  currency: item.currency ?? currency,
                  locale,
                  maximumFractionDigits: 0,
                  style: 'currency',
                })}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  )
}
