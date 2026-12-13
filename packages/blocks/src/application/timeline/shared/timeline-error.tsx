import { Button } from '@tc96/primitives/button'
import { StateSurface } from '@tc96/patterns/surfaces/state/composition/state-surface/state-surface'

/** Props of `TimelineError`. */
export interface TimelineErrorProps {
  /** Text under the title. */
  description: string
  /** Called by the retry button; without it the button is not rendered. */
  onRetry?: () => void
  /** Text of the retry button. */
  retry: string
  /** Heading of the error surface. */
  title: string
}

/**
 * The error surface of a timeline: a `StateSurface` of kind `error` with an optional retry button. It never retries on its own.
 */
export function TimelineError({
  description,
  onRetry,
  retry,
  title,
}: Readonly<TimelineErrorProps>) {
  return (
    <StateSurface
      actions={
        onRetry ? (
          <Button onClick={onRetry} size="sm" variant="outline">
            {retry}
          </Button>
        ) : undefined
      }
      description={description}
      kind="error"
      title={title}
    />
  )
}
