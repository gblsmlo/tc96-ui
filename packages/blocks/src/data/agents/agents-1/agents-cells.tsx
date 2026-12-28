import { formatAmount } from '@tc96/core/helpers/format'
import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { ProgressRing } from '@tc96/patterns/widgets/shared/progress-ring'
import { DataDate, DataOwner } from '../../shared/properties/data-properties'
import { AgentAvatar, AgentStatusValue } from '../shared/agents-cells'
import type { agents1Definition } from './agents-1-definition'

/** The props every cell of `agents1Parts` receives. */
export type AgentCellProps = CollectionCellProps<typeof agents1Definition>

/** The avatar, the name and what the agent does. */
export function AgentNameCell({ record }: AgentCellProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <AgentAvatar agent={record} />
      <span className="grid min-w-0 gap-0.5">
        <span className="truncate font-medium">{record.name}</span>
        <span className="truncate text-muted-foreground">
          {record.description}
        </span>
      </span>
    </div>
  )
}

/** The status of the agent, read-only. */
export function AgentStatusCell({ labels, record }: AgentCellProps) {
  return (
    <AgentStatusValue
      ariaLabel={labels.columns.status}
      labels={labels.options.status}
      status={record.status}
    />
  )
}

/** The runtime where the agent executes. */
export function AgentRuntimeCell({ record }: AgentCellProps) {
  return <span className="truncate">{record.runtime.label}</span>
}

/** The model the agent calls. */
export function AgentModelCell({ record }: AgentCellProps) {
  return <span className="truncate">{record.model}</span>
}

/** The person who answers for the agent. */
export function AgentOwnerCell({ labels, record }: AgentCellProps) {
  return (
    <DataOwner
      ariaLabel={labels.columns.owner}
      owners={[record.owner]}
      placeholder={record.owner.label}
      value={record.owner.id}
    />
  )
}

/** The team of the agent. */
export function AgentTeamCell({ record }: AgentCellProps) {
  return <span className="truncate">{record.team.label}</span>
}

/** The day and time of the last run, or that there was none. */
export function AgentLastRunCell({
  labels,
  locale,
  record,
  texts,
  timeZone,
}: AgentCellProps) {
  if (record.lastRunAt === null)
    return <span className="text-muted-foreground">{texts.noRuns}</span>
  return (
    <DataDate
      ariaLabel={labels.columns.lastRun}
      fallback={texts.noRuns}
      locale={locale}
      timeZone={timeZone}
      value={record.lastRunAt}
      withTime
    />
  )
}

/** The share of runs that ended well as a ring and a percentage, or a dash before the first run. */
export function AgentSuccessRateCell({
  locale,
  record,
  texts,
}: AgentCellProps) {
  if (record.successRate === null)
    return (
      <span className="text-muted-foreground">
        <span aria-hidden="true">—</span>
        <span className="sr-only">{texts.noRuns}</span>
      </span>
    )
  return (
    <div className="flex items-center gap-2">
      <ProgressRing
        className="size-6"
        ratio={record.successRate}
        strokeWidth={14}
      />
      <span className="tabular-nums">
        {formatAmount(record.successRate, {
          locale,
          maximumFractionDigits: 0,
          minimumFractionDigits: 0,
          style: 'percent',
        })}
      </span>
    </div>
  )
}
