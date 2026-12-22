import { Separator as SeparatorPrimitive } from '@base-ui/react/separator'
import type React from 'react'
import { cn } from '@tc96/utils'

/**
 * A 1px line that divides content, rendered with `role="separator"` and `aria-orientation`.
 * Horizontal fills the width of its parent; vertical stretches to the height of a flex row unless a `h-*` class sets its height.
 * It has no size prop: a `w-*` or `h-*` class shortens it.
 * A `bg-*` class replaces the border color.
 */
export function Separator({
  className,
  orientation = 'horizontal',
  ...props
}: SeparatorPrimitive.Props): React.ReactElement {
  return (
    <SeparatorPrimitive
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:not-[[class^='h-']]:not-[[class*='_h-']]:self-stretch",
        className,
      )}
      data-slot="separator"
      orientation={orientation}
      {...props}
    />
  )
}

export { SeparatorPrimitive }
