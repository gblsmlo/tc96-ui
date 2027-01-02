'use client'

import {
  CircleNotchIcon,
  SkipForwardIcon,
  XCircleIcon,
} from '@phosphor-icons/react'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import {
  defineRecordGroup,
  type RecordGroupTone,
} from '@tc96/patterns/records/record-group/core'
import { Button } from '@tc96/primitives/button'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import { cn } from '@tc96/utils'
import { type FlowRunStatus, flowStatusTypes } from '../../../canvas/core'
import type { FlowLogEntry, FlowLogFilter } from '../../core'
import { useFlowInspectorLabels } from '../../store/flow-inspector-context'
import type { FlowInspectorLabels } from '../../types'

const statusIcons = {
  failed: XCircleIcon,
  idle: statusAppearance.backlog.icon,
  'not-run': statusAppearance.backlog.icon,
  running: CircleNotchIcon,
  skipped: SkipForwardIcon,
  success: statusAppearance.done.icon,
} as const

const statusTones: Record<FlowRunStatus, RecordGroupTone> = {
  failed: 'danger',
  idle: 'neutral',
  'not-run': 'neutral',
  running: 'info',
  skipped: 'neutral',
  success: 'success',
}

/** Props of `FlowInspectorLogs`. */
export interface FlowInspectorLogsProps {
  /** Class names for the root. */
  className?: string
  /** Label of the empty state action; the action needs `onEmptyAction` too. */
  emptyActionLabel?: string
  /** Entries already filtered by the consumer. */
  entries: readonly FlowLogEntry[]
  /** Active filter. */
  filter: FlowLogFilter
  /** Overrides of the default texts. */
  labels?: Partial<FlowInspectorLabels>
  /** Called by the empty state action. */
  onEmptyAction?: () => void
  /** Called when the user picks another filter. */
  onFilterChange: (filter: FlowLogFilter) => void
}

/** The run log entries as a `RecordGroupView` list, with the step or all steps choice in its filter. */
export function FlowInspectorLogs({
  className,
  emptyActionLabel,
  entries,
  filter,
  labels: labelOverrides,
  onEmptyAction,
  onFilterChange,
}: FlowInspectorLogsProps) {
  const labels = useFlowInspectorLabels(labelOverrides)
  const schema = defineRecordGroup({
    display: 'list',
    filters: [
      {
        allLabel: labels.logAllSteps,
        id: 'scope',
        label: labels.logFilter,
        options: [{ label: labels.logThisStep, value: 'step' }],
      },
    ],
    title: labels.tabs.logs,
  })

  return (
    <div
      className={cn('flex flex-col gap-3', className)}
      data-slot="flow-inspector-logs"
    >
      <RecordGroupView
        collapsible={false}
        filterValues={{ scope: filter === 'step' ? ['step'] : [] }}
        icons={statusIcons}
        labels={{
          clearFilters: labels.logAllSteps,
          empty: labels.logsEmptyTitle,
          filter: labels.logFilter,
          filters: labels.logFilter,
          noMatches: labels.logsEmptyTitle,
        }}
        onFilterValuesChange={(values) =>
          onFilterChange(values.scope?.includes('step') ? 'step' : 'all')
        }
        schema={schema}
        value={entries.map((entry) => ({
          badge: {
            label: labels.statuses[entry.status],
            status: flowStatusTypes[entry.status],
          },
          icon: entry.status,
          id: entry.id,
          text: entry.description,
          title: `${entry.stepName} #${entry.sequence}`,
          tone: statusTones[entry.status],
        }))}
        variant="card"
      />
      {entries.length ? null : (
        <div
          className="flex flex-col items-center gap-3 text-center"
          data-slot="flow-inspector-logs-empty"
        >
          <p className="text-muted-foreground text-sm">
            {labels.logsEmptyDescription}
          </p>
          {onEmptyAction && emptyActionLabel ? (
            <Button onClick={onEmptyAction} size="sm" variant="outline">
              {emptyActionLabel}
            </Button>
          ) : null}
        </div>
      )}
    </div>
  )
}
