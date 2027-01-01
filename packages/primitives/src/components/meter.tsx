'use client'

import { Meter as MeterPrimitive } from '@base-ui/react/meter'
import type React from 'react'
import { createContext, useContext } from 'react'
import { cn } from '@tc96/utils'

type MeterVariant = 'default' | 'motion' | 'segmented'
type MeterMotionType = 'shimmer' | 'sweep' | 'glow' | 'stripes'
type MeterSize = 'default' | 'sm'
type MeterTextVariant = 'default' | 'caption'
type MeterTone = 'primary' | 'success' | 'destructive'

const MeterRatioContext = createContext(0)

const trackSizeClasses: Record<MeterSize, string> = {
  default: 'h-2',
  sm: 'h-1.5',
}

const toneClasses: Record<MeterTone, string> = {
  primary: 'bg-primary',
  success: 'bg-success',
  destructive: 'bg-destructive',
}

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
 * `variant`, `motionType`, `segments` and `tone` set the default indicator, and `size` the default track; with children, set them on `MeterIndicator` and `MeterTrack`.
 * `percent` writes the share of the range on the default bar, `inside` the fill or at its `tip`; children replace it, and `variant="segmented"` ignores it. It has a height of its own, so `size` does not change a bar with the share `inside`.
 */
export function Meter({
  className,
  children,
  max = 100,
  min = 0,
  value,
  motionType,
  percent,
  segments,
  size,
  tone,
  variant = 'default',
  ...props
}: MeterPrimitive.Root.Props & {
  motionType?: MeterMotionType
  percent?: 'inside' | 'tip'
  segments?: number
  size?: MeterSize
  tone?: MeterTone
  variant?: MeterVariant
}): React.ReactElement {
  const clamped = Math.min(Math.max(value, min), max)
  const ratio = max > min ? (clamped - min) / (max - min) : 0

  return (
    <MeterPrimitive.Root
      className={cn('flex w-full flex-col gap-2', className)}
      max={max}
      min={min}
      value={clamped}
      {...props}
    >
      <MeterRatioContext value={ratio}>
        {children ?? (
          <DefaultBar
            motionType={motionType}
            percent={variant === 'segmented' ? undefined : percent}
            segments={segments}
            share={Math.round(ratio * 100)}
            size={size}
            tone={tone}
            variant={variant}
          />
        )}
      </MeterRatioContext>
    </MeterPrimitive.Root>
  )
}

function DefaultBar({
  motionType,
  percent,
  segments,
  share,
  size,
  tone,
  variant,
}: Readonly<{
  motionType?: MeterMotionType
  percent?: 'inside' | 'tip'
  segments?: number
  share: number
  size?: MeterSize
  tone?: MeterTone
  variant: MeterVariant
}>): React.ReactElement {
  if (percent === 'inside')
    return (
      <MeterTrack className="h-5">
        <MeterIndicator
          className="flex items-center justify-end pe-2"
          variant={variant}
          motionType={motionType}
          tone={tone}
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
        <MeterTrack size={size}>
          <MeterIndicator
            motionType={motionType}
            tone={tone}
            variant={variant}
          />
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
    <MeterTrack size={size}>
      <MeterIndicator
        motionType={motionType}
        segments={segments}
        tone={tone}
        variant={variant}
      />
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

/** The full-range bar, 8px high (6px with `size="sm"`) and fully rounded with `bg-input`; holds the `MeterIndicator`. Around a segmented indicator it drops its own background, so the gaps show. */
export function MeterTrack({
  className,
  size = 'default',
  ...props
}: MeterPrimitive.Track.Props & { size?: MeterSize }): React.ReactElement {
  return (
    <MeterPrimitive.Track
      className={cn(
        'block w-full overflow-hidden rounded-full bg-input has-data-[variant=segmented]:rounded-none has-data-[variant=segmented]:bg-transparent',
        trackSizeClasses[size],
        className,
      )}
      data-slot="meter-track"
      {...props}
    />
  )
}

/**
 * The filled part of the track, as wide as the share of the range, in the color of `tone`, `primary` by default.
 * With `variant="motion"` it grows from zero to the value and moves as `motionType` says: `shimmer` (the default, a wide band of shade), `sweep` (one narrow band), `glow` (the tip lights up) or `stripes`. The motion is always in `primary`, the track never moves, and under `prefers-reduced-motion` the fill stands still.
 * With `variant="segmented"` it splits the track into `segments` equal steps and fills the nearest whole number of them. For a process with named steps, pass the same number to `segments` and to the `max` of the `Meter`. `className` goes to the filled steps, and `children` are not drawn.
 */
export function MeterIndicator({
  children,
  className,
  motionType = 'shimmer',
  segments = 10,
  tone = 'primary',
  variant = 'default',
  ...props
}: MeterPrimitive.Indicator.Props & {
  motionType?: MeterMotionType
  segments?: number
  tone?: MeterTone
  variant?: MeterVariant
}): React.ReactElement {
  const ratio = useContext(MeterRatioContext)

  if (variant === 'segmented') {
    const filled = Math.round(ratio * segments)

    return (
      <MeterPrimitive.Indicator
        className="flex min-w-full gap-1"
        data-slot="meter-indicator"
        data-variant={variant}
        {...props}
      >
        {Array.from({ length: segments }, (_, segment) => (
          <span
            aria-hidden="true"
            className={cn(
              'h-full flex-1 rounded-full',
              segment < filled ? [toneClasses[tone], className] : 'bg-input',
            )}
            data-filled={segment < filled}
            data-slot="meter-segment"
            key={segment}
          />
        ))}
      </MeterPrimitive.Indicator>
    )
  }

  const moving = variant === 'motion'
  const overlay =
    moving && motionType !== 'shimmer' ? overlays[motionType] : undefined

  return (
    <MeterPrimitive.Indicator
      className={cn(
        'rounded-full transition-[width] duration-slow',
        toneClasses[moving ? 'primary' : tone],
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
