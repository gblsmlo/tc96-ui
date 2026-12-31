import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { FunnelSimpleIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { widgetLoadState } from '../../shared/load-state'
import { defaultFinanceWidget7Labels } from './labels'
import type { CSSProperties } from 'react'
import { FinanceWidget7Skeleton } from './finance-widget-7-skeleton'
import type { FinanceWidget7MoverStatus, FinanceWidget7Props } from './types'

const statusTypes = {
  delayed: 'warning',
  halted: 'error',
  live: 'success',
} as const satisfies Record<FinanceWidget7MoverStatus, string>

const moverStatuses: readonly FinanceWidget7MoverStatus[] = [
  'live',
  'delayed',
  'halted',
]

/** Table of market movers in a `Widget`: name, status badge, price and change, with a status filter menu in the header. Composes `Widget`, `Menu`, `Table`, `Badge`, `IconFrame`, `TrendIndicator` and `StateSurface`. It never filters or fetches: the app owns `statusFilter` and passes the rows for it; the filter button renders only with `onStatusFilterChange`. Loading, error, empty and no-result are its own; the precedence is `pending`, then `error`, then empty. */
export function FinanceWidget7({
  error,
  onRetry,
  pending,
  className,
  currency = 'BRL',
  labels: labelsProp,
  locale: localeProp,
  movers,
  onStatusFilterChange,
  statusFilter = [],
}: Readonly<FinanceWidget7Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultFinanceWidget7Labels, ...labelsProp }
  const filtered = statusFilter.length > 0
  const loadState = widgetLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <FinanceWidget7Skeleton label={labels.loading} />,
  })

  return (
    <Widget
      action={
        onStatusFilterChange ? (
          <Menu>
            <MenuTrigger
              render={
                <Button
                  aria-label={
                    filtered
                      ? labels.activeFilters(statusFilter.length)
                      : labels.filter
                  }
                  size={filtered ? 'sm' : 'icon-sm'}
                  type="button"
                  variant="ghost"
                />
              }
            >
              <FunnelSimpleIcon aria-hidden="true" />
              {filtered ? (
                <Badge aria-hidden="true">{statusFilter.length}</Badge>
              ) : null}
            </MenuTrigger>
            <MenuPopup align="end">
              <MenuGroup>
                <MenuGroupLabel>{labels.columnStatus}</MenuGroupLabel>
                {moverStatuses.map((status) => (
                  <MenuCheckboxItem
                    checked={statusFilter.includes(status)}
                    key={status}
                    onCheckedChange={(checked) =>
                      onStatusFilterChange(
                        moverStatuses.filter((other) =>
                          other === status
                            ? checked
                            : statusFilter.includes(other),
                        ),
                      )
                    }
                  >
                    {labels.statuses[status]}
                  </MenuCheckboxItem>
                ))}
              </MenuGroup>
              <MenuSeparator />
              <MenuItem
                disabled={!filtered}
                onClick={() => onStatusFilterChange([])}
              >
                {labels.clearFilters}
              </MenuItem>
            </MenuPopup>
          </Menu>
        ) : undefined
      }
      className={className}
      title={labels.title}
    >
      {loadState ??
        (movers.length === 0 ? (
          <StateSurface
            description={
              filtered ? labels.noResultDescription : labels.emptyDescription
            }
            kind={filtered ? 'no-result' : 'empty'}
            title={filtered ? labels.noResultTitle : labels.emptyTitle}
          />
        ) : (
          <Table
            variant="card"
            style={{ '--card': 'var(--muted)' } as CSSProperties}
          >
            <TableCaption className="sr-only">{labels.title}</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>{labels.columnName}</TableHead>
                <TableHead>{labels.columnStatus}</TableHead>
                <TableHead className="text-end">{labels.columnPrice}</TableHead>
                <TableHead className="text-end">
                  {labels.columnChange}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {movers.map((mover) => (
                <TableRow data-mover={mover.id} key={mover.id}>
                  <TableCell>
                    <span className="flex items-center gap-3">
                      <IconFrame aria-hidden="true" shape="rounded" size="sm">
                        <span className="font-medium text-xs">
                          {getInitials(mover.name)}
                        </span>
                      </IconFrame>
                      <span className="font-medium">{mover.name}</span>
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={statusTypes[mover.status]}>
                      {labels.statuses[mover.status]}
                    </StatusBadge>
                  </TableCell>
                  <TableCell className="text-end tabular-nums">
                    {formatAmount(mover.price, { currency, locale })}
                  </TableCell>
                  <TableCell className="text-end">
                    <TrendIndicator
                      format={{ locale, style: 'percent' }}
                      value={mover.change}
                      {...(labels.trend ? { labels: labels.trend } : {})}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ))}
    </Widget>
  )
}
