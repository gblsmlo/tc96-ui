import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { formatDate, parseIsoDate } from '@tc96/core/helpers/date'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { cn } from '@tc96/utils'
import { Changelog1Item } from './changelog-1-item'
import { defaultChangelog1Labels } from './labels'
import { Changelog1Skeleton } from './changelog-1-skeleton'
import type { Changelog1ChangeType, Changelog1Props } from './types'

const tones = {
  fix: 'warning',
  improvement: 'info',
  new: 'success',
} as const satisfies Record<Changelog1ChangeType, string>

function formatDay(value: string, locale: string) {
  const date = parseIsoDate(value)
  return date ? formatDate(date, 'day', { locale, timeZone: 'UTC' }) : value
}

/**
 * The version history of a product: one row per release with its date (formatted by `formatDate`) and a `Badge` per change kind. Composes the `StateSurface` pattern for the empty and error states. It never fetches and keeps no state; `pending`, then `error`, then an empty list take precedence.
 */
export function Changelog1({
  className,
  error = false,
  labels: labelsProp,
  locale = 'en-US',
  onRetry,
  pending = false,
  releases,
}: Readonly<Changelog1Props>) {
  const labels = {
    ...defaultChangelog1Labels,
    ...labelsProp,
    types: { ...defaultChangelog1Labels.types, ...labelsProp?.types },
  }

  if (pending) {
    return (
      <Changelog1Skeleton
        className={className}
        label={labels.loading}
        title={labels.title}
      />
    )
  }

  return (
    <section aria-label={labels.title} className={cn('grid gap-4', className)}>
      <h3 className="font-medium text-base">{labels.title}</h3>
      {error ? (
        <StateSurface
          actions={
            onRetry ? (
              <Button onClick={onRetry} size="sm" variant="outline">
                {labels.retry}
              </Button>
            ) : undefined
          }
          description={labels.errorDescription}
          kind="error"
          title={labels.errorTitle}
        />
      ) : releases.length === 0 ? (
        <StateSurface
          description={labels.emptyDescription}
          kind="empty"
          title={labels.emptyTitle}
        />
      ) : (
        <ol aria-label={labels.title} className="m-0 list-none p-0">
          {releases.map((release, index) => (
            <Changelog1Item
              key={release.id}
              last={index === releases.length - 1}
              marker={
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-2.5 rounded-full bg-primary"
                />
              }
            >
              <div
                className="grid gap-3 sm:grid-cols-[7rem_1fr]"
                data-release={release.id}
              >
                <time
                  className="text-muted-foreground text-sm"
                  dateTime={release.date}
                >
                  {formatDay(release.date, locale)}
                </time>
                <div className="grid gap-3">
                  <h4 className="font-medium text-sm">{release.version}</h4>
                  {release.entries.map((entry) => (
                    <div
                      className="grid justify-items-start gap-1.5"
                      data-type={entry.type}
                      key={entry.id}
                    >
                      <Badge variant={tones[entry.type]}>
                        {labels.types[entry.type]}
                      </Badge>
                      <ul className="m-0 grid list-disc gap-1 pl-5 text-sm">
                        {entry.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </Changelog1Item>
          ))}
        </ol>
      )}
    </section>
  )
}
