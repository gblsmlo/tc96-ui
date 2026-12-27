import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Button } from '@tc96/primitives/button'
import type { RecordSingleLabels } from './types'

interface RecordSingleErrorProps {
  className?: string
  labels: RecordSingleLabels
  onRetry?: () => void
}

/** The page of a record that did not load. */
export function RecordSingleError({
  className,
  labels,
  onRetry,
}: Readonly<RecordSingleErrorProps>) {
  return (
    <StateSurface
      actions={
        onRetry ? (
          <Button onClick={onRetry} size="sm" variant="outline">
            {labels.retry}
          </Button>
        ) : undefined
      }
      className={className}
      description={labels.errorDescription}
      kind="error"
      title={labels.errorTitle}
    />
  )
}
