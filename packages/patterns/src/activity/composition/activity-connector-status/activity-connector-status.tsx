import { defaultDateLocale } from '@tc96/core/helpers/date'
import { statusTextColor } from '@tc96/primitives/lib/vocabulary'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { RecordStatusBadge } from '../../../record-group/composition/record-status-badge/record-status-badge'
import type {
  ActivityConnectorStatusProps,
  ActivityDefinition,
} from '../../core'
import { resolveConnectorState } from '../../lib/activity-schema'

/** The state of a connector action: a `RecordStatusBadge` whose label and tone come from the schema and the vocabulary, and beside it the detail on one truncated line with the whole text in `title`. */
export function ActivityConnectorStatus<D extends ActivityDefinition>({
  className,
  detail,
  locale = defaultDateLocale,
  schema,
  state,
  ...props
}: Readonly<ActivityConnectorStatusProps<D>>): ReactElement {
  const { category, label } = resolveConnectorState(schema, state, locale)

  return (
    <div
      className={cn('flex min-w-0 items-center gap-2 text-xs', className)}
      data-slot="activity-connector-status"
      data-state={state}
      {...props}
    >
      <RecordStatusBadge color={statusTextColor(category)}>
        {label}
      </RecordStatusBadge>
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
