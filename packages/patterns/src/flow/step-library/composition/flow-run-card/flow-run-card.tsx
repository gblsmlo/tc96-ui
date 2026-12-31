'use client'

import { ClockCounterClockwiseIcon } from '@phosphor-icons/react'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import {
  FlowCard,
  FlowCardAction,
  FlowCardBody,
  FlowCardDescription,
  FlowCardHeader,
  FlowCardHeading,
  FlowCardMedia,
  FlowCardTitle,
} from '@tc96/patterns/flow-card/components/flow-card'
import { Progress } from '@tc96/primitives/progress'
import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import { flowStatusTypes } from '../../../canvas/core'
import { defaultFlowRunCardLabels } from '../../core'
import type { FlowRunCardProps } from '../../types'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'

/** Card with the status and progress of the last run. */
export function FlowRunCard({
  className,
  icon,
  labels,
  run,
}: Readonly<FlowRunCardProps>): ReactElement {
  const texts = usePatternTexts('flowRunCard', defaultFlowRunCardLabels)
  const text = {
    ...texts,
    ...labels,
    statuses: { ...texts.statuses, ...labels?.statuses },
  }
  const titleId = useId()
  const percent = run.total ? Math.round((run.completed / run.total) * 100) : 0
  const summary = text.summary
    .replace('{completed}', String(run.completed))
    .replace('{total}', String(run.total))

  return (
    <div
      className={cn('shrink-0', className)}
      data-slot="flow-run-card"
      data-status={run.status}
    >
      <FlowCard
        aria-labelledby={titleId}
        data-status={run.status}
        role="region"
      >
        <FlowCardHeader>
          <FlowCardMedia>
            {icon ?? <ClockCounterClockwiseIcon aria-hidden="true" />}
          </FlowCardMedia>
          <FlowCardHeading>
            <FlowCardTitle id={titleId} render={<h3 />}>
              {text.title}
            </FlowCardTitle>
            <FlowCardDescription>{run.note ?? summary}</FlowCardDescription>
          </FlowCardHeading>
          <FlowCardAction>
            <StatusBadge status={flowStatusTypes[run.status]}>
              {text.statuses[run.status]}
            </StatusBadge>
          </FlowCardAction>
        </FlowCardHeader>
        <FlowCardBody>
          <Progress aria-label={`${text.title}: ${percent}%`} value={percent} />
        </FlowCardBody>
      </FlowCard>
    </div>
  )
}
