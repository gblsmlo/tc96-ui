"use client";

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import type React from "react";
import { cn } from "@tc96/utils";

/**
 * The root that holds the open state of one panel, with a `CollapsibleTrigger` and a `CollapsiblePanel` inside.
 * Uncontrolled with `defaultOpen`, or controlled with `open` and `onOpenChange`; `disabled` makes the trigger ignore presses and keys.
 */
export function Collapsible({
  ...props
}: CollapsiblePrimitive.Root.Props): React.ReactElement {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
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
  return (
    <CollapsiblePrimitive.Trigger
      className={className}
      data-slot="collapsible-trigger"
      {...props}
    />
  );
}

/**
 * The content the trigger reveals. Its height animates from 0 to the height of its content over 200ms.
 * It is unmounted while closed unless `keepMounted` or `hiddenUntilFound` is set. Also exported as `CollapsibleContent`.
 */
export function CollapsiblePanel({
  className,
  ...props
}: CollapsiblePrimitive.Panel.Props): React.ReactElement {
  return (
    <CollapsiblePrimitive.Panel
      className={cn(
        "h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0",
        className,
      )}
      data-slot="collapsible-panel"
      {...props}
    />
  );
}

export { CollapsiblePrimitive, CollapsiblePanel as CollapsibleContent };
