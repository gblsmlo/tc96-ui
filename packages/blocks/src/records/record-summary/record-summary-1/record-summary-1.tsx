import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@tc96/primitives/avatar'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { resolveInitials } from '@tc96/core/helpers/initials'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { RecordSummary1Skeleton } from './record-summary-1-skeleton'
import { defaultRecordSummary1Labels } from './labels'
import type {
  RecordSummary1Accent,
  RecordSummary1Fact,
  RecordSummary1Props,
} from './types'

function FactAccent({
  accent,
  label,
}: Readonly<{ accent: RecordSummary1Accent; label: string }>) {
  if (accent.kind === 'badge')
    return (
      <StatusBadge status={accent.badge.tone}>{accent.badge.label}</StatusBadge>
    )
  if (accent.kind === 'people') {
    const shown = accent.people.slice(0, 3)
    const hidden = accent.people.slice(3)
    return (
      <AvatarGroup aria-label={label} role="group" size="sm">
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
    )
  }
  return (
    <IconFrame aria-hidden="true" shape="rounded" size="sm">
      {accent.icon}
    </IconFrame>
  )
}

function FactTile({ fact }: Readonly<{ fact: RecordSummary1Fact }>) {
  return (
    <div
      className="grid min-w-0 content-start gap-2 rounded-lg bg-muted/50 p-4"
      data-fact={fact.id}
    >
      <dt className="truncate text-muted-foreground text-sm">{fact.label}</dt>
      <dd className="flex min-w-0 items-center justify-between gap-3">
        <span className="min-w-0 truncate font-medium text-base">
          {fact.value}
        </span>
        {fact.accent ? (
          <FactAccent accent={fact.accent} label={fact.label} />
        ) : null}
      </dd>
    </div>
  )
}

/** Card of detail tiles: a grid of label and value pairs, each value optionally followed by a badge, an avatar stack or an icon. Composes `Widget`, `AvatarGroup` and `IconFrame`. Renders a card, not a page: no `main` landmark. It never fetches, sorts or persists; the app passes prepared facts and owns the retry. */
export function RecordSummary1({
  error,
  onRetry,
  pending,
  className,
  facts,
  labels: labelsProp,
}: Readonly<RecordSummary1Props>) {
  const labels = { ...defaultRecordSummary1Labels, ...labelsProp }

  return (
    <Widget
      aria-label={labels.title}
      className={className}
      empty={facts.length > 0 ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<RecordSummary1Skeleton />}
    >
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map((fact) => (
          <FactTile fact={fact} key={fact.id} />
        ))}
      </dl>
    </Widget>
  )
}
