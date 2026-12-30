import type { ActivityDefinition } from '@tc96/patterns/activity/core'
import type { RecordGroupActivityProps } from '../../shared/record-group/record-group-activity'
import type { RecordGroupActivityLabels } from '../../shared/record-group/record-group-activity-labels'

/** The texts of `RecordGroupActivity1`, with English defaults; the ones of the feed are in the schema. */
export interface RecordGroupActivity1Labels extends RecordGroupActivityLabels {
  /** Description of the error surface. */
  errorDescription: string
  /** Title of the error surface. */
  errorTitle: string
  /** Text of the retry button. */
  retry: string
}

/** Props of `RecordGroupActivity1`. */
export interface RecordGroupActivity1Props extends Omit<
  RecordGroupActivityProps<ActivityDefinition>,
  'labels' | 'loading' | 'schema'
> {
  /** Renders the error surface in place of the activity. */
  error?: boolean
  /** Overrides the texts of the block. */
  labels?: Partial<RecordGroupActivity1Labels>
  /** Called by the retry button; without it the button is not rendered. */
  onRetry?: () => void
  /** Shows placeholder rows until the first entries arrive; wins over `error`. */
  pending?: boolean
  /** The activity made with `defineActivity`; `recordGroupActivity1Schema` by default. */
  schema?: ActivityDefinition
}
