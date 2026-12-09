import { cn } from '@tc96/utils'
import { type ReactNode, useLayoutEffect } from 'react'
import { useCollectionBusyReporter } from '../store/collection-busy'

/** Whether a collection is reloading: records are being read while some are already on screen. With no records the collection is loading for the first time and draws skeleton rows instead. */
export const isCollectionReloading = (
  loading: boolean | undefined,
  recordCount: number,
) => Boolean(loading) && recordCount > 0

/** The layout while it reloads: the records already read stay on screen, dimmed, marked busy and out of reach of the pointer and the keyboard, so no row action or bulk action fires. A polite live region next to them says `label` while it reloads. Always mounted, so the layout never remounts. */
export function CollectionLayoutReloading({
  children,
  label,
  reloading,
}: Readonly<{
  /** The layout drawn with the records already read. */
  children: ReactNode
  /** Text a screen reader announces while the collection reloads. */
  label: string
  /** Whether newer records are being read. */
  reloading: boolean
}>) {
  return (
    <>
      <div
        aria-busy={reloading || undefined}
        className={cn(
          'flex min-h-0 min-w-0 flex-1 flex-col transition-opacity',
          reloading && 'pointer-events-none opacity-60',
        )}
        data-slot="collection-layout-reloading"
        inert={reloading || undefined}
      >
        {children}
      </div>
      <output
        aria-live="polite"
        className="sr-only"
        data-slot="collection-layout-reloading-status"
      >
        {reloading ? label : null}
      </output>
    </>
  )
}

/** Renders nothing; while it is mounted (the `Suspense` fallback) the collection counts as busy. */
export function CollectionLayoutPendingMarker() {
  const reporter = useCollectionBusyReporter()

  useLayoutEffect(() => {
    reporter?.setCodePending(true)
    return () => reporter?.setCodePending(false)
  }, [reporter])

  return null
}

/** Reports the `loading` of the outlet to the collection's busy state. */
export function useReportCollectionLoading(loading: boolean) {
  const reporter = useCollectionBusyReporter()

  useLayoutEffect(() => {
    reporter?.setLoading(loading)
    return () => reporter?.setLoading(false)
  }, [loading, reporter])
}
