import { Button } from '@tc96/primitives/button'
import { StateSurface } from '@tc96/patterns/surfaces/state/composition/state-surface/state-surface'

export interface DashboardErrorProps {
  /** Text explaining the failure. */
  description: string
  /**
   * Called when the retry button is pressed; the button renders only when
   * provided.
   */
  onRetry?: () => void
  /** Text of the retry button. */
  retry: string
  /** Heading of the error state. */
  title: string
}

/** Error state with a title, a description and an optional retry button. */
export function DashboardError({
  description,
  onRetry,
  retry,
  title,
}: Readonly<DashboardErrorProps>) {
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
