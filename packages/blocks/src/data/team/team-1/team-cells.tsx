import { IdentificationBadgeIcon, StarIcon } from '@phosphor-icons/react'
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@tc96/primitives/avatar'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials, resolveInitials } from '@tc96/core/helpers/initials'
import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { ProgressRing } from '@tc96/patterns/widgets/shared/progress-ring'
import { cn } from '@tc96/utils'
import {
  dataPriorities,
  dataPriorityAppearance,
} from '../../shared/properties/data-priority'
import {
  DataDate,
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import type { team1Definition } from './team-1-definition'
import type { TeamPartsOptions, TeamPresence } from './types'

/** The props every cell of `team1Parts` receives. */
export type TeamCellProps = CollectionCellProps<
  typeof team1Definition,
  TeamPartsOptions
>

const presenceDot = {
  away: 'bg-warning',
  offline: 'bg-muted-foreground',
  online: 'bg-success',
} as const satisfies Record<TeamPresence, string>

const starPositions = [1, 2, 3, 4, 5]

const formatDecimal = (value: number, locale: string, fractionDigits: number) =>
  formatAmount(value, {
    locale,
    maximumFractionDigits: fractionDigits,
    minimumFractionDigits: fractionDigits,
    style: 'decimal',
  })

const formatPercent = (ratio: number, locale: string) =>
  formatAmount(ratio, {
    locale,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
    style: 'percent',
  })

const formatDay = (value: string, locale: string) => {
  const parsed = parseDayOrInstant(value)
  return parsed ? formatDate(parsed, 'date', { locale }) : value
}

function PresenceDot({
  className,
  label,
  presence,
}: Readonly<{
  className?: string
  label: string
  presence: TeamPresence
}>) {
  return (
    <span
      className={cn(
        'block size-2.5 rounded-full border-2 border-background',
        presenceDot[presence],
        className,
      )}
      data-presence={presence}
    >
      <span className="sr-only">{label}</span>
    </span>
  )
}

/** The avatar with the presence dot, the name and the email. */
export function TeamMemberCell({ record, texts }: TeamCellProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="relative shrink-0">
        <Avatar>
          {record.imageUrl ? (
            <AvatarImage alt="" src={record.imageUrl} />
          ) : null}
          <AvatarFallback>{getInitials(record.name)}</AvatarFallback>
        </Avatar>
        <PresenceDot
          className="absolute -end-0.5 -bottom-0.5"
          label={texts.presence[record.presence]}
          presence={record.presence}
        />
      </span>
      <span className="grid min-w-0 gap-0.5">
        <span className="flex items-center gap-1 font-medium">
          <span className="truncate">{record.name}</span>
          {record.isCurrentUser ? (
            <span className="shrink-0 font-normal text-muted-foreground">
              {texts.you}
            </span>
          ) : null}
        </span>
        <span className="truncate text-muted-foreground">{record.email}</span>
      </span>
    </div>
  )
}

/** The role as a read-only property. */
export function TeamRoleCell({ labels, record }: TeamCellProps) {
  const { label, tone = 'neutral' } = record.role
  return (
    <DataSelect
      ariaLabel={labels.columns.role}
      options={[{ icon: IdentificationBadgeIcon, label, tone, value: label }]}
      value={label}
    />
  )
}

/** The team's people and its name. */
export function TeamTeamCell({ record, texts }: TeamCellProps) {
  const shown = record.team.members.slice(0, 3)
  const hidden = record.team.members.slice(3)

  return (
    <div className="flex items-center gap-2">
      <AvatarGroup
        aria-label={texts.teamMembers.replace('{team}', record.team.name)}
        role="group"
        size="sm"
      >
        {shown.map((person) => (
          <Avatar
            aria-label={person.label}
            key={person.id}
            role="img"
            title={person.label}
          >
            {person.imageUrl ? (
              <AvatarImage alt="" src={person.imageUrl} />
            ) : null}
            <AvatarFallback>{resolveInitials(person)}</AvatarFallback>
          </Avatar>
        ))}
        {hidden.length ? (
          <AvatarGroupCount
            aria-label={hidden.map((person) => person.label).join(', ')}
            role="img"
          >
            +{hidden.length}
          </AvatarGroupCount>
        ) : null}
      </AvatarGroup>
      <span className="truncate">{record.team.name}</span>
    </div>
  )
}

/** Five stars and the rating with one decimal. */
export function TeamRatingCell({ locale, record, texts }: TeamCellProps) {
  const filled = Math.round(record.rating)
  const text = formatDecimal(record.rating, locale, 1)

  return (
    <div className="flex items-center gap-2">
      <span aria-hidden="true" className="flex items-center gap-0.5">
        {starPositions.map((position) => (
          <StarIcon
            className={cn(
              'size-3.5',
              position <= filled
                ? 'text-warning-foreground'
                : 'text-muted-foreground/40',
            )}
            key={position}
            weight={position <= filled ? 'fill' : 'regular'}
          />
        ))}
      </span>
      <span aria-hidden="true" className="text-sm tabular-nums">
        {text}
      </span>
      <span className="sr-only">{texts.rating.replace('{rating}', text)}</span>
    </div>
  )
}

/** Online while the member is online, else the day last seen. */
export function TeamLastSeenCell({ locale, record, texts }: TeamCellProps) {
  if (record.presence === 'online') {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm">
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-success"
          data-presence="online"
        />
        {texts.presence.online}
      </span>
    )
  }
  return (
    <span className="text-muted-foreground text-sm tabular-nums">
      {formatDay(record.lastSeen, locale)}
    </span>
  )
}

/** The activity as a ring and a percentage. */
export function TeamActivityCell({ locale, record, texts }: TeamCellProps) {
  const percent = formatPercent(record.activity, locale)

  return (
    <div className="flex items-center gap-2">
      <ProgressRing
        className="size-6"
        ratio={record.activity}
        strokeWidth={14}
      />
      <span aria-hidden="true" className="text-sm tabular-nums">
        {percent}
      </span>
      <span className="sr-only">
        {texts.activity.replace('{percent}', percent)}
      </span>
    </div>
  )
}

/** The priority as a read-only property. */
export function TeamPriorityCell({ labels, record, texts }: TeamCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.priority}
      options={dataSelectOptions(
        dataPriorities,
        texts.priorities,
        dataPriorityAppearance,
      )}
      value={record.priority}
    />
  )
}

/** The member's location. */
export function TeamLocationCell({ record }: TeamCellProps) {
  return <span className="truncate">{record.location}</span>
}

/** The day the member joined, read in UTC. */
export function TeamJoinedCell({ labels, locale, record }: TeamCellProps) {
  return (
    <DataDate
      ariaLabel={labels.columns.joined}
      displayLabel={formatDay(record.joined, locale)}
      fallback="—"
      locale={locale}
      timeZone="UTC"
      value={record.joined}
    />
  )
}
