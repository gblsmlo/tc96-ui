'use client'

import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import { RecordGroup } from '@tc96/patterns/records/record-group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/patterns/records/record-group/composition/record-group-row/record-group-row'
import { cn } from '@tc96/utils'
import { type FlowRunStatus, flowStatusTypes } from '../../../canvas/core'
import {
  type FlowStepStats,
  flowStepAbandonment,
  formatFlowDuration,
} from '../../core'
import { useFlowInspectorLabels } from '../../store/flow-inspector-context'
import type { FlowInspectorLabels } from '../../types'

/** Props of `FlowInspectorStatus`. */
export interface FlowInspectorStatusProps {
  /** Class names for the root. */
  className?: string
  /** Duration of the last run, in milliseconds. */
  durationMs?: number
  /** Overrides of the default texts. */
  labels?: Partial<FlowInspectorLabels>
  /** Id of the last run. */
  runId?: string
  /** Test run counts used for the abandonment rate. */
  stats?: FlowStepStats
  /** State of the last run. */
  status?: FlowRunStatus
}

/** Read-only summary of the last run and the test runs of a step. */
export function FlowInspectorStatus({
  className,
  durationMs,
  labels: labelOverrides,
  runId,
  stats,
  status,
}: FlowInspectorStatusProps) {
  const labels = useFlowInspectorLabels(labelOverrides)
  const duration = formatFlowDuration(durationMs)
  const abandonment = stats ? flowStepAbandonment(stats) : null
  const reached = Boolean(status && status !== 'not-run' && status !== 'idle')

  return (
    <div
      className={cn('flex flex-col gap-4', className)}
      data-slot="flow-inspector-status"
    >
      {status || duration || runId ? (
        <RecordGroup collapsible={false} title={labels.lastRun} variant="card">
          {status ? (
            <RecordGroupRow label={labels.state}>
              <StatusBadge status={flowStatusTypes[status]}>
                {labels.statuses[status]}
              </StatusBadge>
            </RecordGroupRow>
          ) : null}
          {duration ? (
            <RecordGroupRow label={labels.duration}>{duration}</RecordGroupRow>
          ) : null}
          {runId ? (
            <RecordGroupRow label={labels.run}>{runId}</RecordGroupRow>
          ) : null}
        </RecordGroup>
      ) : null}
      {stats ? (
        <RecordGroup collapsible={false} title={labels.testRuns} variant="card">
          <RecordGroupRow label={labels.entered}>
            {stats.entered}
          </RecordGroupRow>
          <RecordGroupRow label={labels.completed}>
            {stats.completed}
          </RecordGroupRow>
          <RecordGroupRow label={labels.abandonment}>
            {abandonment === null ? labels.empty : `${abandonment}%`}
          </RecordGroupRow>
        </RecordGroup>
      ) : null}
      {!reached && !stats?.entered ? (
        <p
          className="text-muted-foreground text-sm"
          data-slot="flow-inspector-status-note"
        >
          {labels.noRunNote}
        </p>
      ) : null}
    </div>
  )
}
