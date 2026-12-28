import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@tc96/primitives/avatar'
import { formatAmount } from '@tc96/core/helpers/format'
import { resolveInitials } from '@tc96/core/helpers/initials'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import {
  clampRatio,
  ProgressRing,
} from '@tc96/patterns/widgets/shared/progress-ring'
import { cn } from '@tc96/utils'
import {
  DataDate,
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import type { runtimes1Definition } from './runtimes-1-definition'
import { runtimeStatuses } from './runtimes-options'
import type { RuntimeStatus } from './types'

/** The props every cell of `runtimes1Parts` receives. */
export type RuntimeCellProps = CollectionCellProps<typeof runtimes1Definition>

export const runtimeStatusAppearance = defineStatusAppearance<RuntimeStatus>({
  offline: 'offline',
  online: 'online',
})

const shownAgents = 3

/** The name of the runtime. */
export function RuntimeNameCell({ record }: RuntimeCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

/** The kind of the runtime, by its label in the `kinds` catalog. */
export function RuntimeKindCell({ catalogs, record }: RuntimeCellProps) {
  const kind = catalogs.kinds?.find(({ id }) => id === record.kind)
  return <span className="truncate">{kind?.label ?? record.kind}</span>
}

/** The address of the machine or of the sandbox. */
export function RuntimeHostCell({ record }: RuntimeCellProps) {
  return (
    <span className="truncate font-mono text-muted-foreground">
      {record.host}
    </span>
  )
}

/** The status of the runtime, read-only. */
export function RuntimeStatusCell({ labels, record }: RuntimeCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.status}
      options={dataSelectOptions(
        runtimeStatuses,
        labels.options.status,
        runtimeStatusAppearance,
      )}
      value={record.status}
    />
  )
}

/** The version of the daemon or of the sandbox image. */
export function RuntimeVersionCell({ record }: RuntimeCellProps) {
  return <span className="truncate tabular-nums">{record.version}</span>
}

/** The first agents bound to the runtime and how many more there are. */
export function RuntimeAgentsCell({ record, texts }: RuntimeCellProps) {
  const shown = record.agents.slice(0, shownAgents)
  const hidden = record.agents.slice(shownAgents)
  if (shown.length === 0)
    return <span className="text-muted-foreground">{texts.noAgents}</span>

  return (
    <AvatarGroup
      aria-label={texts.agentsOf.replace('{label}', record.name)}
      role="group"
      size="sm"
    >
      {shown.map((agent) => (
        <Avatar
          aria-label={agent.label}
          key={agent.id}
          role="img"
          title={agent.label}
        >
          {agent.imageUrl ? <AvatarImage alt="" src={agent.imageUrl} /> : null}
          <AvatarFallback>{resolveInitials(agent)}</AvatarFallback>
        </Avatar>
      ))}
      {hidden.length ? (
        <AvatarGroupCount
          aria-label={hidden.map(({ label }) => label).join(', ')}
          role="img"
        >
          +{hidden.length}
        </AvatarGroupCount>
      ) : null}
    </AvatarGroup>
  )
}

/** The running tasks against the concurrency, as a ring and a count that stands out at the limit. */
export function RuntimeTasksCell({ locale, record, texts }: RuntimeCellProps) {
  const { concurrency, runningTasks } = record
  const atLimit = concurrency > 0 && runningTasks >= concurrency
  const count = (value: number) =>
    formatAmount(value, { locale, maximumFractionDigits: 0, style: 'decimal' })
  const running = count(runningTasks)
  const limit = count(concurrency)

  return (
    <div className="flex items-center gap-2">
      <ProgressRing
        className="size-6"
        ratio={clampRatio(runningTasks, concurrency)}
        strokeWidth={14}
      />
      <span
        aria-hidden="true"
        className={cn(
          'whitespace-nowrap tabular-nums',
          atLimit && 'font-medium text-warning-foreground',
        )}
        data-at-limit={atLimit || undefined}
      >
        {running} / {limit}
      </span>
      <span className="sr-only">
        {(atLimit ? texts.tasksAtLimit : texts.tasksRunning)
          .replace('{running}', running)
          .replace('{limit}', limit)}
      </span>
    </div>
  )
}

/** The day and time of the last heartbeat. */
export function RuntimeHeartbeatCell({
  labels,
  locale,
  record,
  texts,
  timeZone,
}: RuntimeCellProps) {
  return (
    <DataDate
      ariaLabel={labels.columns.heartbeat}
      fallback={texts.noHeartbeat}
      locale={locale}
      timeZone={timeZone}
      value={record.heartbeatAt}
      withTime
    />
  )
}
