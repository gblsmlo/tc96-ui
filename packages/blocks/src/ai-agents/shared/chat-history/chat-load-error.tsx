import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'

/** One line in place of a list of conversations that could not be loaded, so the composer above it stays the subject. */
export function ChatLoadError({
  labels,
  onRetry,
}: Readonly<{
  /** Texts of the line and of its button. */
  labels: { errorTitle: string; retry: string }
  /** Called by the retry button; without it there is no button. */
  onRetry?: (() => void) | undefined
}>): ReactElement {
  return (
    <div
      className="flex items-center justify-between gap-3 text-muted-foreground text-sm"
      role="alert"
    >
      {labels.errorTitle}
      {onRetry ? (
        <Button onClick={onRetry} size="sm" variant="ghost">
          {labels.retry}
        </Button>
      ) : null}
    </div>
  )
}
