import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { useId } from 'react'
import { CardBadge } from '../../shared/card-badge'
import { TeamWidget1Skeleton } from './team-widget-1-skeleton'
import { defaultTeamWidget1Labels } from './labels'
import type { TeamWidget1Props } from './types'

/** Profile card with an avatar, name, role, availability badge, up to three stats and optional Message and Follow buttons. Composes `Widget`, `Avatar`, `StatList` and `Button`. Renders nothing when there is no profile and the card is neither pending nor in error. It never fetches or persists; the app passes the profile and handles the actions. */
export function TeamWidget1({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  locale: localeProp,
  onFollow,
  onMessage,
  profile,
}: Readonly<TeamWidget1Props>) {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultTeamWidget1Labels, ...labelsProp }
  const nameId = useId()

  if (pending || error)
    return (
      <Widget
        aria-label={labels.title}
        className={className}
        error={error}
        labels={labels}
        onRetry={onRetry}
        pending={pending}
        skeleton={<TeamWidget1Skeleton />}
      />
    )

  if (!profile) return null

  const stats = profile.stats.slice(0, 3).map((stat) => ({
    ...stat,
    value: formatAmount(stat.value, { locale, style: 'decimal' }),
  }))

  return (
    <Widget aria-labelledby={nameId} className={className}>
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
        {profile.availability ? <CardBadge {...profile.availability} /> : null}
      </div>
      <StatList
        align="center"
        aria-label={labels.stats}
        stats={stats}
        variant="muted"
      />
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
    </Widget>
  )
}
