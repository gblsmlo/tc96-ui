'use client'

import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible'
import type React from 'react'
import { createContext, useContext } from 'react'
import { cn } from '@tc96/utils'

/** Width of the nearest `@container` on the Tailwind scale: 24, 28 or 32rem. */
export type CollapsibleExpandedFrom = 'sm' | 'md' | 'lg'

const wideTriggerClassNames: Record<CollapsibleExpandedFrom, string> = {
  sm: '@sm:hidden',
  md: '@md:hidden',
  lg: '@lg:hidden',
}

const widePanelClassNames: Record<CollapsibleExpandedFrom, string> = {
  sm: '@sm:visible! @sm:h-auto! @sm:overflow-visible',
  md: '@md:visible! @md:h-auto! @md:overflow-visible',
  lg: '@lg:visible! @lg:h-auto! @lg:overflow-visible',
}

const ExpandedFromContext = createContext<CollapsibleExpandedFrom | undefined>(
  undefined,
)

export interface CollapsibleProps extends CollapsiblePrimitive.Root.Props {
  /**
   * From this width of the nearest `@container` up, the panel is always shown and the trigger is hidden, whatever the open state; below it the panel collapses.
   * The panel stays mounted. Without a container around it, it always collapses.
   */
  expandedFrom?: CollapsibleExpandedFrom
}

/**
 * The root that holds the open state of one panel, with a `CollapsibleTrigger` and a `CollapsiblePanel` inside.
 * Uncontrolled with `defaultOpen`, or controlled with `open` and `onOpenChange`; `disabled` makes the trigger ignore presses and keys.
 * Pass `expandedFrom` to collapse only when there is little room.
 */
export function Collapsible({
  expandedFrom,
  ...props
}: CollapsibleProps): React.ReactElement {
  return (
    <ExpandedFromContext.Provider value={expandedFrom}>
      <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
    </ExpandedFromContext.Provider>
  )
}

/**
 * The button that toggles the panel and names it for assistive technology.
 * It sets `data-panel-open` while the panel is open, so a child can style itself from it (a chevron that turns).
 * Pass `render` to draw it as another component, such as a `Button`, and label an icon-only trigger with `aria-label`.
 */
export function CollapsibleTrigger({
  className,
  ...props
}: CollapsiblePrimitive.Trigger.Props): React.ReactElement {
  const expandedFrom = useContext(ExpandedFromContext)

  return (
    <CollapsiblePrimitive.Trigger
      className={
        expandedFrom
          ? cn(className, wideTriggerClassNames[expandedFrom])
          : className
      }
      data-slot="collapsible-trigger"
      {...props}
    />
  )
}

/**
 * The content the trigger reveals. Its height animates from 0 to the height of its content over 200ms.
 * It is unmounted while closed unless `keepMounted` or `hiddenUntilFound` is set, or the root has `expandedFrom`. Also exported as `CollapsibleContent`.
 */
export function CollapsiblePanel({
  className,
  ...props
}: CollapsiblePrimitive.Panel.Props): React.ReactElement {
  const expandedFrom = useContext(ExpandedFromContext)
  // The `hidden` attribute hides at every width, so the closed panel is hidden by class instead.
  const responsiveProps = expandedFrom
    ? { hidden: false, hiddenUntilFound: false, keepMounted: true }
    : {}

  return (
    <CollapsiblePrimitive.Panel
      className={cn(
        'h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-normal data-ending-style:h-0 data-starting-style:h-0',
        expandedFrom && [
          'transition-[height,visibility] data-closed:invisible data-closed:h-0',
          widePanelClassNames[expandedFrom],
        ],
        className,
      )}
      data-slot="collapsible-panel"
      {...props}
      {...responsiveProps}
    />
  )
}

export { CollapsiblePrimitive, CollapsiblePanel as CollapsibleContent }
