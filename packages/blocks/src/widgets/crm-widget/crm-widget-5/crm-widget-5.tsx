import { ChatCircleIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { CardPanel } from '@tc96/primitives/card'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { WidgetShell } from '@tc96/patterns/widgets/shared/widget-shell'
import { cn } from '@tc96/utils'
import { useId } from 'react'
import { CardBadge } from '../../shared/card-badge'
import { widgetLoadState } from '../../shared/load-state'
import { CrmWidget5Skeleton } from './crm-widget-5-skeleton'
import { defaultCrmWidget5Labels } from './labels'
import type { CrmWidget5Props } from './types'

/** Contact summary card with an avatar, name, email, status badge, a stats strip, a list of items with formatted amounts and an optional action button. Composes `WidgetShell`, `CardPanel`, `Avatar`, `IconFrame` and `Button`. It shows its skeleton while there is no contact and no error, so a missing contact reads as loading. It never fetches or persists; the app passes the data and handles `onAction`. */
export function CrmWidget5({
  actionIcon = <ChatCircleIcon />,
  className,
  contact,
  currency = 'BRL',
  error,
  items = [],
  labels: labelsProp,
  locale = 'en-US',
  onAction,
  onRetry,
  pending,
  stats = [],
}: Readonly<CrmWidget5Props>) {
  const labels = { ...defaultCrmWidget5Labels, ...labelsProp }
  const nameId = useId()
  const loadState = widgetLoadState({
    error,
    labels,
    onRetry,
    pending: pending || (!contact && !error),
    skeleton: <CrmWidget5Skeleton label={labels.loading} />,
  })

  if (loadState || !contact) return <div className={className}>{loadState}</div>

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={nameId}
      className={cn('w-full', className)}
    >
      <CardPanel className="grid gap-5">
        <div className="flex items-center gap-4">
          <Avatar size="xl">
            {contact.avatarUrl ? (
              <AvatarImage alt="" src={contact.avatarUrl} />
            ) : null}
            <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
          </Avatar>
          <div className="grid min-w-0 flex-1 justify-items-start gap-2">
            <div className="grid min-w-0 gap-1">
              <h3 className="truncate font-medium leading-none" id={nameId}>
                {contact.name}
              </h3>
              <p className="truncate text-muted-foreground text-sm leading-none">
                {contact.email}
              </p>
            </div>
            {contact.status ? <CardBadge {...contact.status} /> : null}
          </div>
        </div>
        {stats.length > 0 ? (
          <dl
            aria-label={labels.stats}
            className="grid auto-cols-fr grid-flow-col divide-x rounded-lg bg-muted py-3"
          >
            {stats.map((stat) => (
              <div
                className="flex flex-col-reverse items-center gap-0.5 px-2 text-center"
                key={stat.id}
              >
                <dt className="text-muted-foreground text-xs">{stat.label}</dt>
                <dd className="font-medium tabular-nums">{stat.value}</dd>
              </div>
            ))}
          </dl>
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
        {onAction ? (
          <Button onClick={onAction} variant="secondary">
            {actionIcon}
            {labels.action}
          </Button>
        ) : null}
      </CardPanel>
    </WidgetShell>
  )
}
