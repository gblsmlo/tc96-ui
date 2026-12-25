import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import { IconFrame } from '@tc96/primitives/icon-frame'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/primitives/input-group'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { cn } from '@tc96/utils'
import { widgetLoadState } from '../../shared/load-state'
import { defaultFinanceWidget7Labels } from './labels'
import { FinanceWidget7Skeleton } from './finance-widget-7-skeleton'
import type { FinanceWidget7MoverStatus, FinanceWidget7Props } from './types'

const statusVariant = {
  delayed: 'warning',
  halted: 'error',
  live: 'success',
} as const satisfies Record<FinanceWidget7MoverStatus, string>

const trendClassName = (change: number) =>
  change > 0
    ? 'text-success-foreground'
    : change < 0
      ? 'text-destructive-foreground'
      : 'text-muted-foreground'

/** Searchable table of market movers: a search field over a `Table` with name, status badge, price and change. Composes `InputGroup`, `Table`, `Badge`, `IconFrame` and `StateSurface`. It never searches or fetches: the app owns the query and passes the filtered rows. Loading, error, empty and no-result are its own; the precedence is `pending`, then `error`, then empty. */
export function FinanceWidget7({
  error,
  onRetry,
  pending,
  className,
  currency = 'BRL',
  labels: labelsProp,
  locale = 'en-US',
  movers,
  onQueryChange,
  query,
}: Readonly<FinanceWidget7Props>) {
  const labels = { ...defaultFinanceWidget7Labels, ...labelsProp }
  const loadState = widgetLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <FinanceWidget7Skeleton label={labels.loading} />,
  })

  return (
    <div className={cn('grid gap-3', className)}>
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          aria-label={labels.search}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={labels.searchPlaceholder}
          type="search"
          value={query}
        />
      </InputGroup>
      {loadState ??
        (movers.length === 0 ? (
          <StateSurface
            description={
              query ? labels.noResultDescription : labels.emptyDescription
            }
            kind={query ? 'no-result' : 'empty'}
            title={query ? labels.noResultTitle : labels.emptyTitle}
          />
        ) : (
          <Table>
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
                    <Badge variant={statusVariant[mover.status]}>
                      {labels.statuses[mover.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-end tabular-nums">
                    {formatAmount(mover.price, { currency, locale })}
                  </TableCell>
                  <TableCell className="text-end tabular-nums">
                    <span
                      className={trendClassName(mover.change)}
                      data-trend={
                        mover.change > 0
                          ? 'up'
                          : mover.change < 0
                            ? 'down'
                            : 'flat'
                      }
                    >
                      {formatAmount(mover.change, {
                        locale,
                        signDisplay: 'exceptZero',
                        style: 'percent',
                      })}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ))}
    </div>
  )
}
