import { BookmarkSimpleIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { CardPanel } from '@tc96/primitives/card'
import { formatAmount } from '@tc96/core/helpers/format'
import { getInitials } from '@tc96/core/helpers/initials'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { WidgetShell } from '@tc96/patterns/widgets/shared/widget-shell'
import { Toggle } from '@tc96/primitives/toggle'
import { useId } from 'react'
import { sectionLoadState } from '../../shared/load-state'
import { Jobs1Skeleton } from './jobs-1-skeleton'
import { defaultJobs1Labels } from './labels'
import type { Jobs1Job, Jobs1Labels, Jobs1Props, Jobs1WorkMode } from './types'

const workModeVariants = {
  hybrid: 'info',
  onsite: 'secondary',
  remote: 'success',
} as const satisfies Record<Jobs1WorkMode, string>

interface JobCardProps {
  currency: string
  isSaved: boolean
  job: Jobs1Job
  labels: Jobs1Labels
  locale: string
  onApply?: Jobs1Props['onApply']
  onSaveChange?: Jobs1Props['onSaveChange']
}

function JobCard({
  currency,
  isSaved,
  job,
  labels,
  locale,
  onApply,
  onSaveChange,
}: Readonly<JobCardProps>) {
  const titleId = useId()
  const money = (value: number) =>
    formatAmount(value, {
      currency: job.salary?.currency ?? currency,
      locale,
      maximumFractionDigits: 0,
      style: 'currency',
    })

  return (
    <WidgetShell density="medium" aria-labelledby={titleId} data-job={job.id}>
      <CardPanel className="grid gap-4">
        <div className="flex items-start gap-3">
          <IconFrame shape="rounded" size="lg">
            <span className="font-medium text-sm">
              {getInitials(job.company)}
            </span>
          </IconFrame>
          <div className="grid min-w-0 flex-1 gap-0.5">
            <h3 className="truncate font-medium" id={titleId}>
              {job.title}
            </h3>
            <p className="truncate text-muted-foreground text-sm">
              {job.company}
            </p>
          </div>
          {onSaveChange ? (
            <Toggle
              aria-label={
                isSaved ? labels.unsave(job.title) : labels.save(job.title)
              }
              onPressedChange={(next) => onSaveChange(job.id, next)}
              pressed={isSaved}
              size="sm"
              variant="outline"
            >
              <BookmarkSimpleIcon weight={isSaved ? 'fill' : 'regular'} />
            </Toggle>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Badge size="large" variant={workModeVariants[job.workMode]}>
            {labels.workModes[job.workMode]}
          </Badge>
          <span className="text-muted-foreground">{job.location}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          {job.salary ? (
            <p
              className="font-medium text-sm tabular-nums"
              data-slot="jobs-1-salary"
            >
              {labels.salary(money(job.salary.min), money(job.salary.max))}
            </p>
          ) : (
            <span />
          )}
          {onApply ? (
            <Button
              aria-label={labels.applyTo(job.title, job.company)}
              onClick={() => onApply(job.id)}
              size="sm"
            >
              {labels.apply}
            </Button>
          ) : null}
        </div>
      </CardPanel>
    </WidgetShell>
  )
}

/** Grid of job cards with company, location, work mode, formatted salary range, a save toggle and an Apply button; an empty list shows an empty state surface. Composes `Card`, `Button` and `StateSurface`. The saved state is controlled: the block never stores it, the app passes `saved` and updates it from `onSaveChange`. It never fetches or persists. */
export function Jobs1({
  error,
  onRetry,
  pending,
  className,
  currency = 'BRL',
  jobs,
  labels: labelsProp,
  locale = 'en-US',
  onApply,
  onSaveChange,
  saved = [],
}: Readonly<Jobs1Props>) {
  const labels = { ...defaultJobs1Labels, ...labelsProp }
  const loadState = sectionLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <Jobs1Skeleton label={labels.loading} />,
  })

  if (loadState)
    return (
      <section aria-label={labels.title} className={className}>
        {loadState}
      </section>
    )

  if (jobs.length === 0) {
    return (
      <StateSurface
        className={className}
        description={labels.emptyDescription}
        kind="empty"
        title={labels.emptyTitle}
      />
    )
  }

  return (
    <section aria-label={labels.title} className={className}>
      <ul className="grid list-none gap-4 md:grid-cols-2 xl:grid-cols-3">
        {jobs.map((job) => (
          <li className="min-w-0" key={job.id}>
            <JobCard
              currency={currency}
              isSaved={saved.includes(job.id)}
              job={job}
              labels={labels}
              locale={locale}
              onApply={onApply}
              onSaveChange={onSaveChange}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
