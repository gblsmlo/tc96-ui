import { usePatternTexts } from '@tc96/patterns/locale/use-pattern-texts'
import { defaultWidgetTexts } from '@tc96/patterns/widgets/lib/texts'
import { Button } from '@tc96/primitives/button'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'

/** Busy wrapper (`output` with `aria-busy`) that every widget skeleton renders its placeholder shapes inside. */
export function WidgetSkeleton({
  children,
  className,
  label,
}: Readonly<{
  /** Placeholder shapes of the widget. */
  children: ReactNode
  /** Extra classes merged into the wrapper. */
  className?: string
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <output
      aria-busy="true"
      aria-label={label}
      className={cn('block', className)}
      data-slot="widget-skeleton"
    >
      {children}
    </output>
  )
}

function WidgetError({
  labels,
  onRetry,
}: Readonly<{ labels: WidgetLoadLabels; onRetry?: () => void }>) {
  const texts = usePatternTexts('widgets', defaultWidgetTexts).load

  return (
    <StateSurface
      actions={
        onRetry ? (
          <Button onClick={onRetry} size="sm" variant="outline">
            {labels.retry ?? texts.retry}
          </Button>
        ) : undefined
      }
      description={labels.errorDescription ?? texts.errorDescription}
      kind="error"
      title={labels.errorTitle}
    />
  )
}

export function widgetLoadState({
  error,
  labels,
  onRetry,
  pending,
  skeleton,
}: Readonly<
  WidgetLoadProps & { labels: WidgetLoadLabels; skeleton: ReactNode }
>): ReactNode {
  if (pending) return skeleton
  if (error) return <WidgetError labels={labels} onRetry={onRetry} />
  return null
}

/** Placeholder rows with an icon, two text lines and a trailing amount. */
export function RowsSkeleton({
  count,
}: Readonly<{
  /** Number of placeholder rows. */
  count: number
}>) {
  return (
    <div className="grid gap-2">
      {Array.from({ length: count }, (_, index) => `row-${index}`).map((id) => (
        <div
          className="flex items-center gap-3 rounded-lg border px-3 py-3"
          key={id}
        >
          <Skeleton className="size-8 shrink-0 rounded-md" />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <Skeleton className="h-4 w-36 max-w-full" />
            <Skeleton className="h-3.5 w-52 max-w-full" />
          </div>
          <Skeleton className="h-4 w-20 shrink-0" />
        </div>
      ))}
    </div>
  )
}
