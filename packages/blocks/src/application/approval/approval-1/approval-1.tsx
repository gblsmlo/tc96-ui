import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { Button } from '@tc96/primitives/button'
import { getInitials } from '@tc96/core/helpers/initials'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import { defaultApproval1Labels } from './labels'
import { Approval1Skeleton } from './approval-1-skeleton'
import type { Approval1Props, Approval1Status } from './types'

const statusTypes = {
  approved: 'success',
  pending: 'warning',
  rejected: 'error',
} as const satisfies Record<Approval1Status, string>

/**
 * A horizontal approval flow: one card per step with the owner, date and `StatusBadge`, and approve and reject buttons on the current step. Composes `ScrollArea` and the `StateSurface` pattern for the empty and error states. It never decides: the consumer applies the approval and passes the new steps.
 */
export function Approval1({
  className,
  currentStepId,
  error = false,
  labels: labelsProp,
  onApprove,
  onReject,
  onRetry,
  pending = false,
  steps,
}: Readonly<Approval1Props>) {
  const labels = { ...defaultApproval1Labels, ...labelsProp }

  let body: ReactNode
  if (pending) {
    body = <Approval1Skeleton label={labels.loading} />
  } else if (error) {
    body = (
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
    )
  } else if (steps.length === 0) {
    body = (
      <StateSurface
        description={labels.emptyDescription}
        kind="empty"
        title={labels.emptyTitle}
      />
    )
  } else {
    body = (
      <ScrollArea>
        <ol
          aria-label={labels.title}
          className="m-0 flex w-max list-none items-start p-0 pb-3"
        >
          {steps.map((step, index) => {
            const current = step.id === currentStepId
            return (
              <li
                aria-current={current ? 'step' : undefined}
                className="flex items-start"
                data-current={current ? '' : undefined}
                data-step={step.id}
                key={step.id}
              >
                <div
                  className={cn(
                    'grid w-64 gap-3 rounded-xl border bg-card p-4 text-card-foreground',
                    current && 'border-primary ring-1 ring-primary',
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Avatar>
                      {step.owner.image ? (
                        <AvatarImage
                          alt={step.owner.name}
                          src={step.owner.image}
                        />
                      ) : null}
                      <AvatarFallback>
                        {getInitials(step.owner.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="truncate text-sm">{step.owner.name}</span>
                  </div>
                  <div className="grid gap-1">
                    <span className="font-medium text-sm">{step.name}</span>
                    <span className="text-muted-foreground text-xs">
                      {step.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={statusTypes[step.status]}>
                      {labels.statuses[step.status]}
                    </StatusBadge>
                    {current ? (
                      <span className="font-medium text-primary text-xs">
                        {labels.currentStep}
                      </span>
                    ) : null}
                  </div>
                  {current ? (
                    <div className="flex gap-2">
                      <Button onClick={() => onApprove?.(step.id)} size="sm">
                        {labels.approve}
                      </Button>
                      <Button
                        onClick={() => onReject?.(step.id)}
                        size="sm"
                        variant="outline"
                      >
                        {labels.reject}
                      </Button>
                    </div>
                  ) : null}
                </div>
                {index < steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="mt-8 h-px w-6 shrink-0 bg-border"
                    data-slot="approval-1-connector"
                  />
                ) : null}
              </li>
            )
          })}
        </ol>
      </ScrollArea>
    )
  }

  return (
    <section
      aria-label={labels.title}
      className={cn('grid grid-cols-[minmax(0,1fr)] gap-3', className)}
    >
      <h3 className="font-medium text-base">{labels.title}</h3>
      {body}
    </section>
  )
}
