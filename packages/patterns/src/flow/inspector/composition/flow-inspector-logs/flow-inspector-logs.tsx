'use client'

import { Button } from '@tc96/primitives/button'
import { RecordGroup } from '@tc96/patterns/record-group/composition/record-group/record-group'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@tc96/primitives/empty'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { cn } from '@tc96/utils'
import { LogEntry } from '../../components/log-entry'
import type { FlowLogEntry, FlowLogFilter } from '../../core'
import { useFlowInspectorLabels } from '../../store/flow-inspector-context'
import type { FlowInspectorLabels } from '../../types'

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

/** Read-only list of run log entries with a step or all filter. */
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

  return (
    <div
      className={cn('flex flex-col gap-3', className)}
      data-slot="flow-inspector-logs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToggleGroup
          aria-label={labels.logFilter}
          onValueChange={(value) => {
            const next = value[0]
            if (next === 'step' || next === 'all') onFilterChange(next)
          }}
          size="sm"
          value={[filter]}
          variant="outline"
        >
          <ToggleGroupItem value="step">{labels.logThisStep}</ToggleGroupItem>
          <ToggleGroupItem value="all">{labels.logAllSteps}</ToggleGroupItem>
        </ToggleGroup>
        <p className="text-muted-foreground text-xs">
          {labels.logCount(entries.length)}
        </p>
      </div>
      {entries.length ? (
        <RecordGroup collapsible={false} variant="card">
          <ul
            className="flex flex-col divide-y"
            data-slot="flow-inspector-log-list"
          >
            {entries.map((entry) => (
              <LogEntry
                entry={entry}
                key={entry.id}
                statusLabel={labels.statuses[entry.status]}
              />
            ))}
          </ul>
        </RecordGroup>
      ) : (
        <Empty className="py-8 md:py-10" data-slot="flow-inspector-logs-empty">
          <EmptyHeader>
            <EmptyTitle className="text-base">
              {labels.logsEmptyTitle}
            </EmptyTitle>
            <EmptyDescription>{labels.logsEmptyDescription}</EmptyDescription>
          </EmptyHeader>
          {onEmptyAction && emptyActionLabel ? (
            <EmptyContent>
              <Button onClick={onEmptyAction} size="sm" variant="outline">
                {emptyActionLabel}
              </Button>
            </EmptyContent>
          ) : null}
        </Empty>
      )}
    </div>
  )
}
