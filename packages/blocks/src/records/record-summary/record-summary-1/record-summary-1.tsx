import { Badge } from '@tc96/primitives/badge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { AvatarStack } from '@tc96/patterns/widgets/shared/avatar-stack'
import { WidgetFrame } from '@tc96/patterns/widgets/shared/widget-frame'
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
      <Badge variant={accent.badge.tone ?? 'secondary'}>
        {accent.badge.label}
      </Badge>
    )
  if (accent.kind === 'people')
    return <AvatarStack aria-label={label} people={accent.people} size="sm" />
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

/** Card of detail tiles: a grid of label and value pairs, each value optionally followed by a badge, an avatar stack or an icon. Composes `WidgetShell`, `CardPanel`, `AvatarStack` and `IconFrame`. Renders a card, not a page: no `main` landmark. It never fetches, sorts or persists; the app passes prepared facts and owns the retry. */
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
    <WidgetFrame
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
    </WidgetFrame>
  )
}
