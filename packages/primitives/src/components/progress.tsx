'use client'

import { Progress as ProgressPrimitive } from '@base-ui/react/progress'
import type React from 'react'
import { cn } from '@tc96/utils'

/** A progress bar built on Base UI Progress. With no children it renders a track and an indicator; pass `ProgressLabel`, `ProgressValue` and your own track to compose it. Leave `value` as `null` for an indeterminate bar. */
export function Progress({
  className,
  children,
  ...props
}: ProgressPrimitive.Root.Props): React.ReactElement {
  return (
    <ProgressPrimitive.Root
      className={cn('flex w-full flex-col gap-2', className)}
      data-slot="progress"
      {...props}
    >
      {children ? (
        children
      ) : (
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      )}
    </ProgressPrimitive.Root>
  )
}

/** The visible label of the bar; it names the progressbar for assistive technology. */
export function ProgressLabel({
  className,
  ...props
}: ProgressPrimitive.Label.Props): React.ReactElement {
  return (
    <ProgressPrimitive.Label
      className={cn('font-medium text-sm', className)}
      data-slot="progress-label"
      {...props}
    />
  )
}

/** The rail the indicator fills. */
export function ProgressTrack({
  className,
  ...props
}: ProgressPrimitive.Track.Props): React.ReactElement {
  return (
    <ProgressPrimitive.Track
      className={cn(
        'block h-1.5 w-full overflow-hidden rounded-full bg-input',
        className,
      )}
      data-slot="progress-track"
      {...props}
    />
  )
}

/** The filled part of the track; its width follows `value`. Without a value, a highlight runs along the whole track, and stands still under `prefers-reduced-motion`. */
export function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props): React.ReactElement {
  return (
    <ProgressPrimitive.Indicator
      className={cn(
        'bg-primary transition-[width] duration-slow data-indeterminate:h-full data-indeterminate:animate-skeleton data-indeterminate:bg-transparent data-indeterminate:bg-linear-to-r data-indeterminate:from-transparent data-indeterminate:via-primary data-indeterminate:to-transparent data-indeterminate:bg-size-[200%_100%] motion-reduce:data-indeterminate:animate-none',
        className,
      )}
      data-slot="progress-indicator"
      {...props}
    />
  )
}

/** The formatted value as text, such as "40%". */
export function ProgressValue({
  className,
  ...props
}: ProgressPrimitive.Value.Props): React.ReactElement {
  return (
    <ProgressPrimitive.Value
      className={cn('text-sm tabular-nums', className)}
      data-slot="progress-value"
      {...props}
    />
  )
}

export { ProgressPrimitive }
