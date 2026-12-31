import { formatAmount } from '@tc96/core/helpers/format'
import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { FigureRows } from './figure-rows'
import type { ContactDealsLabels, ContactDealsProps } from './types'

/** Strip of figures over the list of items with their amounts; each one is hidden when empty. */
export function ContactFigures({
  currency = 'BRL',
  items = [],
  labels,
  locale: localeProp,
  stats = [],
}: Readonly<
  Pick<ContactDealsProps, 'currency' | 'items' | 'locale' | 'stats'> & {
    /** Accessible names of the strip and of the list. */
    labels: Pick<ContactDealsLabels, 'items' | 'stats'>
  }
>) {
  const locale = useLocaleTag(localeProp)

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
        <FigureRows
          aria-label={labels.items}
          rows={items.map(({ amount, currency: own, ...item }) => ({
            ...item,
            value: formatAmount(amount, {
              currency: own ?? currency,
              locale,
              maximumFractionDigits: 0,
              style: 'currency',
            }),
          }))}
        />
      ) : null}
    </>
  )
}
