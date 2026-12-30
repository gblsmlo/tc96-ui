'use client'

import { CircleNotchIcon } from '@phosphor-icons/react'
import type React from 'react'
import { cn } from '@tc96/utils'
import { usePrimitiveTexts } from '@tc96/primitives/lib/locale'

export const spinnerSizes = ['sm', 'default', 'lg'] as const
export type SpinnerSize = (typeof spinnerSizes)[number]

const spinnerSizeClassNames: Record<SpinnerSize, string> = {
  sm: 'size-4',
  default: 'size-6',
  lg: 'size-8',
}

export interface SpinnerProps extends Omit<
  React.ComponentProps<typeof CircleNotchIcon>,
  'size'
> {
  /** 16, 24 or 32px. Without it, the spinner takes the size its parent gives to icons, or 24px. */
  size?: SpinnerSize
}

/**
 * A turning Phosphor `CircleNotchIcon` (`svg`) with `role="status"` and `aria-label="Loading"`, or the text of the `LocaleProvider`, for work that has started and has no known end. It spins while mounted and takes the text color of where it sits. Set its size with `size`; beside `text-sm`, use `sm`.
 *
 * Name it after the work when it is the only sign of it (`aria-label="Loading invoices"`); hide it with `aria-hidden="true"` when visible text beside it already says it. The rotation does not stop under `prefers-reduced-motion`: add `motion-reduce:animate-none` to `className`.
 */
export function Spinner({
  className,
  size,
  ...props
}: SpinnerProps): React.ReactElement {
  const texts = usePrimitiveTexts()
  return (
    <CircleNotchIcon
      aria-label={texts.loading}
      className={cn(
        'animate-spin',
        size && spinnerSizeClassNames[size],
        className,
      )}
      role="status"
      size={24}
      {...props}
    />
  )
}
