import type { StatusCategory } from '@tc96/primitives/lib/vocabulary'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { StatusBadge } from '../../../status-badge/components/status-badge'
import type { StatusType } from '../../../status-badge/core'
import type {
  ActivityConnectorStatusProps,
  ActivityDefinition,
} from '../../core'
import { resolveConnectorState } from '../../lib/activity-schema'
import { useVocabulary } from '@tc96/primitives/lib/locale'

const statusTypes: Readonly<Record<StatusCategory, StatusType>> = {
  backlog: 'plan',
  blocked: 'error',
  canceled: 'default',
  done: 'success',
  'in-progress': 'run',
  'in-review': 'warning',
  todo: 'plan',
}

/** The state of a connector action: a `StatusBadge` whose label and type come from the schema and the vocabulary, and beside it the detail on one truncated line with the whole text in `title`. */
export function ActivityConnectorStatus<D extends ActivityDefinition>({
  className,
  detail,
  locale: _locale,
  schema,
  state,
  ...props
}: Readonly<ActivityConnectorStatusProps<D>>): ReactElement {
  const vocabulary = useVocabulary()
  const { category, label } = resolveConnectorState(schema, state, vocabulary)

  return (
    <div
      className={cn('flex min-w-0 items-center gap-2 text-xs', className)}
      data-slot="activity-connector-status"
      data-state={state}
      {...props}
    >
      <StatusBadge status={statusTypes[category]}>{label}</StatusBadge>
      {detail ? (
        <span
          className="min-w-0 truncate text-muted-foreground"
          data-slot="activity-connector-detail"
          title={detail}
        >
          {detail}
        </span>
      ) : null}
    </div>
  )
}
