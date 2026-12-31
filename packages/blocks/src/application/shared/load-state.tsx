import { usePatternTexts } from '@tc96/patterns/locale/use-pattern-texts'
import { defaultWidgetTexts } from '@tc96/patterns/widgets/lib/texts'
import { Button } from '@tc96/primitives/button'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'

/** Busy wrapper (`output` with `aria-busy`) that every section skeleton renders its placeholder shapes inside. */
export function SectionSkeleton({
  children,
  className,
  label,
}: Readonly<{
  /** Placeholder shapes of the section. */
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
      data-slot="section-skeleton"
    >
      {children}
    </output>
  )
}

function SectionError({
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

export function sectionLoadState({
  error,
  labels,
  onRetry,
  pending,
  skeleton,
}: Readonly<
  WidgetLoadProps & { labels: WidgetLoadLabels; skeleton: ReactNode }
>): ReactNode {
  if (pending) return skeleton
  if (error) return <SectionError labels={labels} onRetry={onRetry} />
  return null
}
