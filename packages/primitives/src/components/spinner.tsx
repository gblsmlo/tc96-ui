import { CircleNotchIcon } from '@phosphor-icons/react'
import type React from 'react'
import { cn } from '@tc96/utils'

/**
 * A turning Phosphor `CircleNotchIcon` (`svg`) with `role="status"` and `aria-label="Loading"`, for work that has started and has no known end. It spins while mounted, takes the text color of where it sits and is 24px unless a parent sizes `svg` children or `className` carries a `size-*` class. It has no size steps of its own: match the text beside it, `size-4` for `text-sm` and `size-5` for `text-base`.
 *
 * Name it after the work when it is the only sign of it (`aria-label="Loading invoices"`); hide it with `aria-hidden="true"` when visible text beside it already says it. The rotation does not stop under `prefers-reduced-motion`: add `motion-reduce:animate-none` to `className`.
 */
export function Spinner({
  className,
  ...props
}: React.ComponentProps<typeof CircleNotchIcon>): React.ReactElement {
  return (
    <CircleNotchIcon
      aria-label="Loading"
      className={cn('animate-spin', className)}
      role="status"
      size={24}
      {...props}
    />
  )
}
