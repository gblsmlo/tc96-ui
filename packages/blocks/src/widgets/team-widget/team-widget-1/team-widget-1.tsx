import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { CardPanel } from '@tc96/primitives/card'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import { WidgetShell } from '@tc96/patterns/widgets/shared/widget-shell'
import { useId } from 'react'
import { CardBadge } from '../../shared/card-badge'
import { widgetLoadState } from '../../shared/load-state'
import { TeamWidget1Skeleton } from './team-widget-1-skeleton'
import { defaultTeamWidget1Labels } from './labels'
import type { TeamWidget1Props } from './types'

/** Profile card with an avatar, name, role, availability badge, up to three stats and optional Message and Follow buttons. Composes `WidgetShell`, `CardPanel`, `Avatar` and `Button`. Renders nothing when there is no profile and the card is neither pending nor in error. It never fetches or persists; the app passes the profile and handles the actions. */
export function TeamWidget1({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  locale = 'en-US',
  onFollow,
  onMessage,
  profile,
}: Readonly<TeamWidget1Props>) {
  const labels = { ...defaultTeamWidget1Labels, ...labelsProp }
  const loadState = widgetLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <TeamWidget1Skeleton label={labels.loading} />,
  })

  const nameId = useId()

  if (loadState)
    return (
      <WidgetShell aria-label={labels.title} className={className}>
        {loadState}
      </WidgetShell>
    )

  if (!profile) return null

  const stats = profile.stats.slice(0, 3)

  return (
    <WidgetShell aria-labelledby={nameId} className={className}>
      <CardPanel className="grid gap-5">
        <div className="grid justify-items-center gap-3 text-center">
          <Avatar size="xl">
            {profile.imageUrl ? (
              <AvatarImage alt="" src={profile.imageUrl} />
            ) : null}
            <AvatarFallback>{getInitials(profile.name)}</AvatarFallback>
          </Avatar>
          <div className="grid gap-0.5">
            <h3 className="font-medium text-lg" id={nameId}>
              {profile.name}
            </h3>
            <p className="text-muted-foreground text-sm">{profile.role}</p>
          </div>
          {profile.availability ? (
            <CardBadge {...profile.availability} />
          ) : null}
        </div>
        <dl
          aria-label={labels.stats}
          className="grid grid-flow-col auto-cols-fr divide-x border-t pt-4 text-center"
        >
          {stats.map((stat) => (
            <div
              className="flex flex-col-reverse gap-0.5 px-2"
              data-stat={stat.id}
              key={stat.id}
            >
              <dt className="truncate text-muted-foreground text-xs">
                {stat.label}
              </dt>
              <dd className="font-medium text-lg tabular-nums">
                {formatAmount(stat.value, { locale, style: 'decimal' })}
              </dd>
            </div>
          ))}
        </dl>
        {onMessage || onFollow ? (
          <div className="flex gap-2">
            {onMessage ? (
              <Button
                className="flex-1"
                onClick={() => onMessage(profile.id)}
                size="sm"
                variant="outline"
              >
                {labels.message}
              </Button>
            ) : null}
            {onFollow ? (
              <Button
                className="flex-1"
                onClick={() => onFollow(profile.id)}
                size="sm"
              >
                {labels.follow}
              </Button>
            ) : null}
          </div>
        ) : null}
      </CardPanel>
    </WidgetShell>
  )
}
