import { Button } from '@tc96/primitives/button'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'
import type { ReactElement, ReactNode } from 'react'

export const defaultInlineLoadLabels: Pick<
  WidgetLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Check your connection and try again.',
  retry: 'Try again',
}

/** Loading and error states of a one-line widget, which has no room for the error surface of a card. */
export function InlineLoadState({
  error,
  labels,
  onRetry,
  skeleton,
}: Readonly<
  Omit<WidgetLoadProps, 'pending'> & {
    /** Texts of both states. */
    labels: WidgetLoadLabels
    /** Placeholder shapes of the loading state. */
    skeleton: ReactNode
  }
>): ReactElement {
  if (!error)
    return (
      <output
        aria-busy="true"
        aria-label={labels.loading}
        className="flex flex-1 items-center justify-between gap-3"
        data-slot="widget-skeleton"
      >
        {skeleton}
      </output>
    )

  return (
    <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
      <p className="min-w-0 text-sm" role="alert">
        {labels.errorTitle}
        <span className="block text-muted-foreground text-xs">
          {labels.errorDescription}
        </span>
      </p>
      {onRetry ? (
        <Button onClick={onRetry} size="sm" type="button" variant="outline">
          {labels.retry}
        </Button>
      ) : null}
    </div>
  )
}
