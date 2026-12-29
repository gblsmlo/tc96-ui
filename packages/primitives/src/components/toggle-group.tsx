'use client'

import type { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group'
import type { VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@tc96/utils'
import { Separator } from '@tc96/primitives/separator'
import {
  Toggle as ToggleComponent,
  type toggleVariants,
} from '@tc96/primitives/toggle'

export const ToggleGroupContext: React.Context<
  VariantProps<typeof toggleVariants>
> = React.createContext<VariantProps<typeof toggleVariants>>({
  size: 'default',
  variant: 'default',
})

export interface ToggleGroupProps
  extends ToggleGroupPrimitive.Props, VariantProps<typeof toggleVariants> {
  /** Visual style given to every item: `default` leaves a 2px gap, `outline` joins the items into one bordered strip. */
  variant?: 'default' | 'outline'
  /** Size given to every item; `auto` takes the size of what the item holds, such as a small chart over a label. */
  size?: 'auto' | 'default' | 'lg' | 'sm'
}

/**
 * A group of `ToggleGroupItem` toggle buttons with one roving tab stop and arrow-key focus. The items sit in a row, or in a column when `orientation="vertical"`. The group gives its `variant` and `size` to every item through context. Name it with `aria-label`; `multiple` allows several pressed items.
 */
export function ToggleGroup({
  className,
  variant = 'default',
  size = 'default',
  orientation = 'horizontal',
  children,
  ...props
}: ToggleGroupProps): React.ReactElement {
  return (
    <ToggleGroupPrimitive
      className={cn(
        'flex w-fit *:focus-visible:z-10 dark:*:[[data-slot=separator]:has(+[data-slot=toggle]:hover)]:before:bg-input/64 dark:*:[[data-slot=separator]:has(+[data-slot=toggle][data-pressed])]:before:bg-input dark:*:[[data-slot=toggle]:hover+[data-slot=separator]]:before:bg-input/64 dark:*:[[data-slot=toggle][data-pressed]+[data-slot=separator]]:before:bg-input',
        orientation === 'horizontal'
          ? '*:pointer-coarse:after:min-w-auto'
          : 'flex-col *:pointer-coarse:after:min-h-auto',
        variant === 'default'
          ? 'gap-0.5'
          : orientation === 'horizontal'
            ? '*:not-first:rounded-s-none *:not-last:rounded-e-none *:not-first:border-s-0 *:not-last:border-e-0 *:not-first:not-data-[slot=separator]:before:-start-[0.5px] *:not-last:not-data-[slot=separator]:before:-end-[0.5px] *:not-first:before:rounded-s-none *:not-last:before:rounded-e-none'
            : '*:not-first:rounded-t-none *:not-last:rounded-b-none *:not-first:border-t-0 *:not-last:border-b-0 *:not-first:not-data-[slot=separator]:before:-top-[0.5px] *:not-last:not-data-[slot=separator]:before:-bottom-[0.5px] *:not-first:before:rounded-t-none *:not-last:before:rounded-b-none *:data-[slot=toggle]:not-last:before:hidden dark:*:last:before:hidden dark:*:first:before:block',
        className,
      )}
      data-size={size}
      data-slot="toggle-group"
      data-variant={variant}
      orientation={orientation}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ size, variant }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

export interface ToggleGroupItemProps
  extends TogglePrimitive.Props, VariantProps<typeof toggleVariants> {
  /** Visual style; the value set on the group wins. */
  variant?: 'default' | 'outline'
  /** Size; the value set on the group wins. */
  size?: 'auto' | 'default' | 'lg' | 'sm'
}

/**
 * One toggle of a `ToggleGroup`, identified by `value`. It takes the group's `variant` and `size`.
 */
export function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}: ToggleGroupItemProps): React.ReactElement {
  const context = React.useContext(ToggleGroupContext)

  const resolvedVariant = context.variant || variant
  const resolvedSize = context.size || size

  return (
    <ToggleComponent
      className={className}
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      size={resolvedSize}
      variant={resolvedVariant}
      {...props}
    >
      {children}
    </ToggleComponent>
  )
}

/**
 * A divider between two items of a `ToggleGroup`. Use `orientation="horizontal"` in a vertical group. Arrow keys skip it.
 */
export function ToggleGroupSeparator({
  className,
  orientation = 'vertical',
  ...props
}: React.ComponentProps<typeof Separator>): React.ReactElement {
  return (
    <Separator
      className={cn(
        'pointer-events-none relative bg-input before:absolute before:inset-0 dark:before:bg-input/32',
        className,
      )}
      orientation={orientation}
      {...props}
    />
  )
}

export { ToggleGroupPrimitive }
