import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { cn } from '@tc96/utils'
import { type ReactNode, useId } from 'react'
import { widgetLoadState } from '../../shared/load-state'
import { ContactDealsSkeleton } from './contact-deals-skeleton'
import type {
  ContactDealsAlign,
  ContactDealsLabels,
  ContactDealsProps,
} from './types'

/** Card with one contact, a strip of figures, the deals with their amounts and an optional action under them. */
export function ContactDealsCard({
  action,
  align = 'start',
  className,
  contact,
  contactBadge,
  contactMenu,
  currency = 'BRL',
  error,
  items = [],
  labels,
  locale = 'en-US',
  onRetry,
  pending,
  stats = [],
}: Readonly<
  ContactDealsProps & {
    /** Control under the list. */
    action?: ReactNode
    /** `center` stacks the avatar over the name and email, as a profile. Defaults to `start`. */
    align?: ContactDealsAlign
    /** Badge in the top corner of the header. */
    contactBadge?: ReactNode
    /** Menu after the badge, in the same corner. */
    contactMenu?: ReactNode
    /** Texts of the card, already merged with the defaults of the block. */
    labels: ContactDealsLabels
  }
>) {
  const nameId = useId()
  const centered = align === 'center'
  const loadState = widgetLoadState({
    error,
    labels,
    onRetry,
    pending: pending || (!contact && !error),
    skeleton: (
      <ContactDealsSkeleton
        action={Boolean(action)}
        align={align}
        label={labels.loading}
      />
    ),
  })

  if (loadState || !contact) return <div className={className}>{loadState}</div>

  return (
    <Widget
      density="medium"
      aria-labelledby={nameId}
      className={cn('w-full', className)}
    >
      <div className="grid gap-5">
        <div
          className={
            centered
              ? 'relative grid grid-cols-1 justify-items-center gap-3 text-center'
              : 'flex items-center gap-4'
          }
          data-align={align}
          data-slot="contact-header"
        >
          <Avatar size="xl">
            {contact.avatarUrl ? (
              <AvatarImage alt="" src={contact.avatarUrl} />
            ) : null}
            <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
          </Avatar>
          <div
            className={cn(
              'grid min-w-0 gap-1',
              centered ? 'max-w-full justify-items-center' : 'flex-1',
            )}
          >
            <h3
              className="max-w-full truncate font-medium leading-none"
              id={nameId}
            >
              {contact.name}
            </h3>
            <p className="max-w-full truncate text-muted-foreground text-sm leading-none">
              {contact.email}
            </p>
          </div>
          {contactBadge || contactMenu ? (
            <div
              className={cn(
                'flex items-center gap-1',
                centered ? 'absolute end-0 top-0' : 'shrink-0 self-start',
              )}
              data-slot="contact-corner"
            >
              {contactBadge}
              {contactMenu}
            </div>
          ) : null}
        </div>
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
        {action}
      </div>
    </Widget>
  )
}
