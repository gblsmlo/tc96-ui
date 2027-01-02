import { Button } from '@tc96/primitives/button'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import type { ReactElement } from 'react'
import type { RecordPreviewStatusLabels } from '../core'

export function RecordPreviewStatusBody({
  labels,
  onRetry,
  status,
}: Readonly<{
  labels: RecordPreviewStatusLabels
  onRetry?: () => void
  status: 'error' | 'not-found'
}>): ReactElement {
  if (status === 'error') {
    return (
      <StateSurface
        actions={
          onRetry ? (
            <Button onClick={onRetry} size="sm" variant="outline">
              {labels.retry}
            </Button>
          ) : undefined
        }
        description={labels.errorDescription}
        kind="error"
        title={labels.errorTitle}
      />
    )
  }

  return (
    <StateSurface
      description={labels.notFoundDescription}
      kind="not-found"
      title={labels.notFoundTitle}
    />
  )
}
