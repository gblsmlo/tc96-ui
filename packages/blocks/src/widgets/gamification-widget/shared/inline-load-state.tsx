import { Button } from '@tc96/primitives/button'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import { usePatternTexts } from '@tc96/patterns/locale/use-pattern-texts'
import { defaultWidgetTexts } from '@tc96/patterns/widgets/lib/texts'
import type { ReactElement, ReactNode } from 'react'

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
  const texts = usePatternTexts('widgets', defaultWidgetTexts).load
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
          {labels.errorDescription ?? texts.errorDescription}
        </span>
      </p>
      {onRetry ? (
        <Button onClick={onRetry} size="sm" type="button" variant="outline">
          {labels.retry ?? texts.retry}
        </Button>
      ) : null}
    </div>
  )
}
