'use client'

import { Meter as MeterPrimitive } from '@base-ui/react/meter'
import type React from 'react'
import { cn } from '@tc96/utils'

type MeterVariant = 'default' | 'motion'
type MeterMotionType = 'shimmer' | 'sweep' | 'glow' | 'stripes'
type MeterTextVariant = 'default' | 'caption'

const labelClasses: Record<MeterTextVariant, string> = {
  default: 'font-medium text-foreground text-sm',
  caption: 'text-muted-foreground text-xs',
}

const valueClasses: Record<MeterTextVariant, string> = {
  default: 'text-foreground text-sm tabular-nums',
  caption: 'text-muted-foreground text-xs tabular-nums',
}

const shade =
  'color-mix(in oklab, var(--color-primary) 55%, var(--color-background))'

function loop(
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
): (node: HTMLSpanElement | null) => (() => void) | undefined {
  return (node) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animation = node?.animate?.(keyframes, {
      iterations: Number.POSITIVE_INFINITY,
      ...options,
    })
    return () => animation?.cancel()
  }
}

// Module-level refs: a new function on each render would restart the loop.
const overlays = {
  sweep: {
    backgroundImage: `linear-gradient(90deg, transparent, ${shade}, transparent)`,
    className: 'start-0 w-1/3',
    ref: loop(
      [{ transform: 'translateX(-100%)' }, { transform: 'translateX(300%)' }],
      { duration: 1200, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
    ),
  },
  glow: {
    backgroundImage: `linear-gradient(90deg, transparent, ${shade})`,
    className: 'end-0 w-12',
    ref: loop([{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], {
      duration: 1200,
      easing: 'ease-in-out',
    }),
  },
  stripes: {
    backgroundImage: `repeating-linear-gradient(-45deg, transparent 0 4px, ${shade} 4px 8px)`,
    className: '-start-4 end-0',
    ref: loop(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(11.31px)' }],
      { duration: 600 },
    ),
  },
} as const

/**
 * A graphical display of a value within a known range, as a `div` with `role="meter"`.
 * With no children it renders a `MeterTrack` holding a `MeterIndicator`; children replace that default, so compose `MeterLabel`, `MeterValue` and the track yourself, with `MeterFooter` to put the label and value below the track.
 * `value` is clamped to `[min, max]`, also for `getAriaValueText` and the children of `MeterValue`.
 * Name it with `MeterLabel` or `aria-label`; the value text is announced through `aria-valuetext`.
 * `variant` and `motionType` set the default indicator; with children, set them on `MeterIndicator`.
 * `percent` writes the share of the range on the default bar, `inside` the fill or at its `tip`; children replace it.
 */
export function Meter({
  className,
  children,
  max = 100,
  min = 0,
  value,
  motionType,
  percent,
  variant = 'default',
  ...props
}: MeterPrimitive.Root.Props & {
  motionType?: MeterMotionType
  percent?: 'inside' | 'tip'
  variant?: MeterVariant
}): React.ReactElement {
  const clamped = Math.min(Math.max(value, min), max)

  return (
    <MeterPrimitive.Root
      className={cn('flex w-full flex-col gap-2', className)}
      max={max}
      min={min}
      value={clamped}
      {...props}
    >
      {children ?? (
        <DefaultBar
          motionType={motionType}
          percent={percent}
          share={
            max > min ? Math.round(((clamped - min) / (max - min)) * 100) : 0
          }
          variant={variant}
        />
      )}
    </MeterPrimitive.Root>
  )
}

function DefaultBar({
  motionType,
  percent,
  share,
  variant,
}: Readonly<{
  motionType?: MeterMotionType
  percent?: 'inside' | 'tip'
  share: number
  variant: MeterVariant
}>): React.ReactElement {
  if (percent === 'inside')
    return (
      <MeterTrack className="h-5">
        <MeterIndicator
          className="flex items-center justify-end pe-2"
          variant={variant}
          motionType={motionType}
        >
          <span
            aria-hidden="true"
            className="relative font-medium text-primary-foreground text-xs tabular-nums"
            data-slot="meter-percent"
          >
            {share}%
          </span>
        </MeterIndicator>
      </MeterTrack>
    )

  if (percent === 'tip')
    return (
      <div className="relative flex h-5 items-center">
        <MeterTrack>
          <MeterIndicator motionType={motionType} variant={variant} />
        </MeterTrack>
        <span
          aria-hidden="true"
          className="-translate-x-1/2 absolute rounded-full bg-primary px-1.5 font-medium text-primary-foreground text-xs tabular-nums leading-5 transition-[inset-inline-start] duration-slow starting:start-5! motion-reduce:transition-none rtl:translate-x-1/2"
          data-slot="meter-percent"
          style={{
            insetInlineStart: `clamp(1.25rem, ${share}%, calc(100% - 1.25rem))`,
          }}
        >
          {share}%
        </span>
      </div>
    )

  return (
    <MeterTrack>
      <MeterIndicator motionType={motionType} variant={variant} />
    </MeterTrack>
  )
}

/** The visible name of the meter, in `font-medium`, or small muted text with `variant="caption"`. Wires `aria-labelledby` on the meter. */
export function MeterLabel({
  className,
  variant = 'default',
  ...props
}: MeterPrimitive.Label.Props & {
  variant?: MeterTextVariant
}): React.ReactElement {
  return (
    <MeterPrimitive.Label
      className={cn(labelClasses[variant], className)}
      data-slot="meter-label"
      data-variant={variant}
      {...props}
    />
  )
}

/** The full-range bar, 8px high and fully rounded with `bg-input`; holds the `MeterIndicator`. */
export function MeterTrack({
  className,
  ...props
}: MeterPrimitive.Track.Props): React.ReactElement {
  return (
    <MeterPrimitive.Track
      className={cn(
        'block h-2 w-full overflow-hidden rounded-full bg-input',
        className,
      )}
      data-slot="meter-track"
      {...props}
    />
  )
}

/**
 * The filled part of the track, as wide as the share of the range, in `bg-primary`.
 * With `variant="motion"` it grows from zero to the value and moves as `motionType` says: `shimmer` (the default, a wide band of shade), `sweep` (one narrow band), `glow` (the tip lights up) or `stripes`. The track never moves, and under `prefers-reduced-motion` the fill stands still.
 */
export function MeterIndicator({
  children,
  className,
  motionType = 'shimmer',
  variant = 'default',
  ...props
}: MeterPrimitive.Indicator.Props & {
  motionType?: MeterMotionType
  variant?: MeterVariant
}): React.ReactElement {
  const moving = variant === 'motion'
  const overlay =
    moving && motionType !== 'shimmer' ? overlays[motionType] : undefined

  return (
    <MeterPrimitive.Indicator
      className={cn(
        'rounded-full bg-primary transition-[width] duration-slow',
        moving && 'starting:w-0! motion-reduce:transition-none',
        moving &&
          motionType === 'shimmer' &&
          'animate-skeleton bg-linear-to-r bg-size-[200%_100%] from-35% from-primary via-[color-mix(in_oklab,var(--color-primary)_55%,var(--color-background))] to-65% to-primary motion-reduce:animate-none',
        overlay && 'relative overflow-hidden',
        className,
      )}
      data-motion-type={moving ? motionType : undefined}
      data-slot="meter-indicator"
      data-variant={variant}
      {...props}
    >
      {overlay ? (
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-y-0 motion-reduce:hidden',
            overlay.className,
          )}
          data-slot="meter-motion"
          key={motionType}
          ref={overlay.ref}
          style={{ backgroundImage: overlay.backgroundImage }}
        />
      ) : null}
      {children}
    </MeterPrimitive.Indicator>
  )
}

/** The formatted value in `tabular-nums`, small and muted with `variant="caption"`. Hidden from assistive technology: the meter announces `aria-valuetext` instead. */
export function MeterValue({
  className,
  variant = 'default',
  ...props
}: MeterPrimitive.Value.Props & {
  variant?: MeterTextVariant
}): React.ReactElement {
  return (
    <MeterPrimitive.Value
      className={cn(valueClasses[variant], className)}
      data-slot="meter-value"
      data-variant={variant}
      {...props}
    />
  )
}

/** The row below the `MeterTrack`, with `MeterLabel` at the start and `MeterValue` at the end. */
export function MeterFooter({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn('flex items-center justify-between gap-2', className)}
      data-slot="meter-footer"
      {...props}
    />
  )
}

export { MeterPrimitive }
