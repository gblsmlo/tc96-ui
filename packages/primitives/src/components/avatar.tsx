'use client'

import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar'
import type React from 'react'
import { cn } from '@tc96/utils'

const AVATAR_GROUP_CUT =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E\")"

export const avatarSizes = ['sm', 'default', 'lg', 'xl'] as const
export type AvatarSize = (typeof avatarSizes)[number]

const avatarSizeClassNames: Record<AvatarSize, string> = {
  sm: '[--avatar-size:--spacing(6)]',
  default: '[--avatar-size:--spacing(8)]',
  lg: '[--avatar-size:--spacing(10)]',
  xl: '[--avatar-size:--spacing(12)]',
}

export interface AvatarProps extends AvatarPrimitive.Root.Props {
  /** 24, 32, 40 or 48px. Without it, the avatar takes the size of its group, or 32px. */
  size?: AvatarSize
}

/**
 * The circle that holds the image and the fallback. Renders a `span`, or the element passed in `render`.
 * Set its size with `size`; the initials are 37.5% of it, never under 10px.
 * Rendered as a `button`, it needs an `aria-label`: the image's `alt` is gone whenever the fallback shows.
 */
export function Avatar({
  className,
  size,
  ...props
}: AvatarProps): React.ReactElement {
  return (
    <AvatarPrimitive.Root
      className={cn(
        '@container relative isolate inline-flex size-(--avatar-size,--spacing(8)) shrink-0 select-none items-center justify-center overflow-hidden rounded-full align-middle font-medium text-[max(0.625rem,calc(var(--avatar-size,--spacing(8))*0.375))]/none',
        size && avatarSizeClassNames[size],
        className,
      )}
      data-size={size}
      data-slot="avatar"
      {...props}
    />
  )
}

/**
 * The photo. Renders the `img` only after it loads; while it loads, after it fails and without `src`, the fallback shows.
 * Pass `alt` with the person's name, or `""` when the name is written next to the avatar.
 */
export function AvatarImage({
  className,
  ...props
}: AvatarPrimitive.Image.Props): React.ReactElement {
  return (
    <AvatarPrimitive.Image
      className={cn(
        'absolute inset-0 z-10 size-full rounded-[inherit] object-cover data-error:invisible data-loading:invisible',
        className,
      )}
      data-slot="avatar-image"
      {...props}
    />
  )
}

// `::first-letter` keeps the initials in one text node, so text queries and screen readers still get all of them.
const oneLetterClassName =
  '@max-[25px]:text-[0px] @max-[25px]:first-letter:text-[max(0.625rem,calc(var(--avatar-size,--spacing(8))*0.375))]/none'

function renderInitials(children: React.ReactNode): React.ReactNode {
  if (typeof children !== 'string' || !/^\p{L}{2,}$/u.test(children)) {
    return children
  }
  return <span className={oneLetterClassName}>{children}</span>
}

/**
 * What the avatar shows without a loaded image, usually the initials, in the `foreground` color on the `border` one.
 * In an avatar of 24px or less, initials passed as a string show only the first letter.
 */
export function AvatarFallback({
  children,
  className,
  ...props
}: AvatarPrimitive.Fallback.Props): React.ReactElement {
  return (
    <AvatarPrimitive.Fallback
      className={cn(
        'absolute inset-0 flex size-full items-center justify-center rounded-[inherit] bg-border text-foreground',
        className,
      )}
      data-slot="avatar-fallback"
      {...props}
    >
      {renderInitials(children)}
    </AvatarPrimitive.Fallback>
  )
}

export interface AvatarGroupProps extends React.ComponentProps<'div'> {
  /** Which end of the row stays a whole circle; every other avatar is cut where its neighbor covers it. */
  topmost?: 'first' | 'last'
  /** The size of every avatar in the row that has no `size` of its own. */
  size?: AvatarSize
}

/**
 * A row of overlapping avatars. Each avatar after the first moves 30% of the group's size into the previous one,
 * and the one underneath is cut by a mask with a transparent gap. Set `size` on the group, not on each avatar.
 * Give it `role="group"` and an `aria-label` that names the people, and hide the avatars with `aria-hidden="true"`.
 */
export function AvatarGroup({
  className,
  style,
  topmost = 'first',
  size,
  ...props
}: AvatarGroupProps): React.ReactElement {
  return (
    <div
      className={cn(
        'flex w-fit items-center',
        '[--avatar-group-size:var(--avatar-size,--spacing(8))]',
        '[--avatar-group-gap:var(--avatar-gap,calc(var(--avatar-group-size)/16))]',
        '[--avatar-group-overlap:var(--avatar-overlap,calc(var(--avatar-group-size)*0.3))]',
        '[--avatar-group-cut-end:calc(var(--avatar-group-size)*1.5-var(--avatar-group-overlap))]',
        '[--avatar-group-cut-radius:calc(var(--avatar-group-size)/2+var(--avatar-group-gap))]',
        '[--avatar-group-cut-start:calc(var(--avatar-group-overlap)-var(--avatar-group-size)/2)]',
        '[--avatar-group-mask-position:0_0,calc(var(--avatar-group-cut-x)-var(--avatar-group-cut-radius))_50%]',
        '[--avatar-group-mask-size:100%_100%,calc(var(--avatar-group-cut-radius)*2)_calc(var(--avatar-group-cut-radius)*2)]',
        '[--avatar-group-mask:none]',
        'supports-[mask-composite:subtract]:[--avatar-group-mask:var(--avatar-group-cut-image),var(--avatar-group-cut-image)]',
        '[--avatar-group-nudge:var(--avatar-nudge,calc((var(--avatar-group-overlap)+var(--avatar-group-gap))*0.3))]',
        '*:not-first:-ms-(--avatar-group-overlap)',
        topmost === 'first'
          ? '*:not-first:mask-(--avatar-group-mask) *:not-first:mask-subtract *:not-first:mask-position-(--avatar-group-mask-position) *:not-first:mask-no-repeat *:not-first:mask-size-(--avatar-group-mask-size) [--avatar-group-cut-x:var(--avatar-group-cut-start)] *:not-first:*:data-[slot=avatar-fallback]:ps-[calc(var(--avatar-group-nudge)*2)] supports-[mask-composite:subtract]:*:not-first:rounded-none rtl:[--avatar-group-cut-x:var(--avatar-group-cut-end)]'
          : '*:not-last:mask-(--avatar-group-mask) *:not-last:mask-subtract *:not-last:mask-position-(--avatar-group-mask-position) *:not-last:mask-no-repeat *:not-last:mask-size-(--avatar-group-mask-size) [--avatar-group-cut-x:var(--avatar-group-cut-end)] *:not-last:*:data-[slot=avatar-fallback]:pe-[calc(var(--avatar-group-nudge)*2)] supports-[mask-composite:subtract]:*:not-last:rounded-none rtl:[--avatar-group-cut-x:var(--avatar-group-cut-start)]',
        size && avatarSizeClassNames[size],
        className,
      )}
      data-size={size}
      data-slot="avatar-group"
      data-topmost={topmost}
      style={
        {
          '--avatar-group-cut-image': AVATAR_GROUP_CUT,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

/** The `+N` at the end of a group, for the people not shown. */
export function AvatarGroupCount({
  children,
  className,
  ...props
}: AvatarProps): React.ReactElement {
  return (
    <Avatar
      className={cn('text-muted-foreground', className)}
      data-slot="avatar-group-count"
      {...props}
    >
      <AvatarFallback>{children}</AvatarFallback>
    </Avatar>
  )
}

export { AvatarPrimitive }
