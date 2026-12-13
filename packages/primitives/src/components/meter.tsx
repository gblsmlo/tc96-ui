"use client";

import { Meter as MeterPrimitive } from "@base-ui/react/meter";
import type React from "react";
import { cn } from "@tc96/utils";

/**
 * A graphical display of a value within a known range, as a `div` with `role="meter"`.
 * With no children it renders a `MeterTrack` holding a `MeterIndicator`; children replace that default, so compose `MeterLabel`, `MeterValue` and the track yourself.
 * Name it with `MeterLabel` or `aria-label`; the value text is announced through `aria-valuetext`.
 */
export function Meter({
  className,
  children,
  ...props
}: MeterPrimitive.Root.Props): React.ReactElement {
  return (
    <MeterPrimitive.Root
      className={cn("flex w-full flex-col gap-2", className)}
      {...props}
    >
      {children ? (
        children
      ) : (
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      )}
    </MeterPrimitive.Root>
  );
}

/** The visible name of the meter, in `font-medium`. Wires `aria-labelledby` on the meter. */
export function MeterLabel({
  className,
  ...props
}: MeterPrimitive.Label.Props): React.ReactElement {
  return (
    <MeterPrimitive.Label
      className={cn("font-medium text-foreground text-sm", className)}
      data-slot="meter-label"
      {...props}
    />
  );
}

/** The full-range bar, 8px high with `bg-input`; holds the `MeterIndicator`. */
export function MeterTrack({
  className,
  ...props
}: MeterPrimitive.Track.Props): React.ReactElement {
  return (
    <MeterPrimitive.Track
      className={cn("block h-2 w-full overflow-hidden bg-input", className)}
      data-slot="meter-track"
      {...props}
    />
  );
}

/** The filled part of the track, as wide as the share of the range, in `bg-primary`. */
export function MeterIndicator({
  className,
  ...props
}: MeterPrimitive.Indicator.Props): React.ReactElement {
  return (
    <MeterPrimitive.Indicator
      className={cn("bg-primary transition-all duration-500", className)}
      data-slot="meter-indicator"
      {...props}
    />
  );
}

/** The formatted value in `tabular-nums`. Hidden from assistive technology: the meter announces `aria-valuetext` instead. */
export function MeterValue({
  className,
  ...props
}: MeterPrimitive.Value.Props): React.ReactElement {
  return (
    <MeterPrimitive.Value
      className={cn("text-foreground text-sm tabular-nums", className)}
      data-slot="meter-value"
      {...props}
    />
  );
}

export { MeterPrimitive };
