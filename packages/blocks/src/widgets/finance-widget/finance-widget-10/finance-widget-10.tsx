import type { ReactElement } from 'react'
import { ExpandableList } from '../../shared/expandable-list'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { FinanceWidget10Skeleton } from './finance-widget-10-skeleton'
import { defaultFinanceWidget10Labels } from './labels'
import type { FinanceWidget10Props } from './types'

/** Card with a divided list of assets, each with its value, a badge with its change and a secondary figure. */
export function FinanceWidget10({
  action,
  assets,
  changeFormat,
  error,
  expand,
  labels: labelsProp,
  onRetry,
  pending,
  title,
  ...props
}: Readonly<FinanceWidget10Props>): ReactElement {
  const labels = { ...defaultFinanceWidget10Labels, ...labelsProp }

  return (
    <Widget
      action={action}
      data-widget="asset-list"
      empty={assets.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<FinanceWidget10Skeleton />}
      title={title}
      {...props}
    >
      <ExpandableList items={assets} {...expand}>
        {(shown) => (
          <ul
            aria-label={labels.list}
            className="divide-y divide-border/40"
            data-slot="asset-list"
          >
            {shown.map((asset) => (
              <li
                className="flex min-w-0 items-center gap-3 py-3 first:pt-0 last:pb-0"
                data-slot="asset-list-item"
                key={asset.id}
              >
                {asset.icon}
                <div className="grid min-w-0 flex-1 gap-0.5">
                  <span className="truncate text-muted-foreground text-sm">
                    {asset.name}
                  </span>
                  <span className="truncate font-semibold text-sm tabular-nums">
                    {asset.value}
                  </span>
                </div>
                {asset.meta ? (
                  <div className="shrink-0 text-muted-foreground text-sm tabular-nums">
                    {asset.meta}
                  </div>
                ) : null}
                {asset.change === undefined ? null : (
                  <TrendIndicator
                    className="shrink-0"
                    value={asset.change}
                    {...(changeFormat ? { format: changeFormat } : {})}
                    {...(labels.trend ? { labels: labels.trend } : {})}
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </ExpandableList>
    </Widget>
  )
}
