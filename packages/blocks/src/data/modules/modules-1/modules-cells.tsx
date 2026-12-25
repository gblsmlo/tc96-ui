import { StarIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { formatDateRange } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { resolveInitials } from '@tc96/core/helpers/initials'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import {
  clampRatio,
  ProgressRing,
} from '@tc96/patterns/widgets/shared/progress-ring'
import {
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import type { modules1Definition } from './modules-1-definition'
import { moduleStatuses } from './modules-options'
import type { ModulePartsOptions, ModuleStatus } from './types'

/** The props every cell of `modules1Parts` receives. */
export type ModuleCellProps = CollectionCellProps<
  typeof modules1Definition,
  ModulePartsOptions
>

export const moduleStatusAppearance = defineStatusAppearance<ModuleStatus>({
  backlog: 'backlog',
  done: 'done',
  'in-progress': 'in-progress',
  planned: 'todo',
})

const millisecondsInDay = 86_400_000

const fill = (text: string, values: Readonly<Record<string, string>>) =>
  text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match)

/** The name, with a star on a favorite, over the kind, the owner and the address. */
export function ModuleNameCell({ record, texts }: ModuleCellProps) {
  const { owner } = record

  return (
    <div className="grid min-w-0">
      <span className="flex items-center gap-1.5 font-medium">
        <span className="truncate leading-5">{record.name}</span>
        {record.favorite ? (
          <span className="shrink-0 text-warning-foreground">
            <StarIcon aria-hidden="true" className="size-3.5" weight="fill" />
            <span className="sr-only">{texts.favorite}</span>
          </span>
        ) : null}
      </span>
      <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
        <span>{record.kind}</span>
        <span aria-hidden="true">·</span>
        <Avatar aria-hidden="true" className="size-4" size="sm">
          {owner.imageUrl ? <AvatarImage alt="" src={owner.imageUrl} /> : null}
          <AvatarFallback>{resolveInitials(owner)}</AvatarFallback>
        </Avatar>
        <span className="sr-only">
          {fill(texts.owner, { name: owner.label })}
        </span>
        <span aria-hidden="true">{owner.label}</span>
        <span aria-hidden="true">·</span>
        <span className="truncate font-mono">{record.domain}</span>
      </span>
    </div>
  )
}

/** The share of tasks done, as a ring, a percentage and a count. */
export function ModuleProgressCell({ locale, record, texts }: ModuleCellProps) {
  const ratio = clampRatio(record.tasksDone, record.tasksTotal)
  const count = (value: number) =>
    formatAmount(value, { locale, maximumFractionDigits: 0, style: 'decimal' })

  return (
    <div className="flex items-center gap-3">
      <ProgressRing className="size-7" ratio={ratio} strokeWidth={12} />
      <span className="grid tabular-nums">
        <span className="font-medium">
          {fill(texts.ready, {
            percent: formatAmount(ratio, {
              locale,
              maximumFractionDigits: 0,
              minimumFractionDigits: 0,
              style: 'percent',
            }),
          })}
        </span>
        <span className="text-muted-foreground">
          {fill(texts.tasks, {
            done: count(record.tasksDone),
            total: count(record.tasksTotal),
          })}
        </span>
      </span>
    </div>
  )
}

/** The delivery window and how many days it takes. */
export function ModuleWindowCell({ locale, record, texts }: ModuleCellProps) {
  const start = new Date(record.startsOn)
  const end = new Date(record.endsOn)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null
  const days = Math.round((end.getTime() - start.getTime()) / millisecondsInDay)

  return (
    <span className="grid tabular-nums">
      <span className="font-medium">
        {formatDateRange(start, end, 'day', { locale, timeZone: 'UTC' })}
      </span>
      <span className="text-muted-foreground">
        {fill(texts.windowDays, { days: String(days) })}
      </span>
    </span>
  )
}

/** The status of the module, read-only. */
export function ModuleStatusCell({ labels, record }: ModuleCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.status}
      options={dataSelectOptions(
        moduleStatuses,
        labels.options.status,
        moduleStatusAppearance,
      )}
      value={record.status}
    />
  )
}
