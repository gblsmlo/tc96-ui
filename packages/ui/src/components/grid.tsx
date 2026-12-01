"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "@tc96/utils";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

export const gridVariants = cva("grid", {
  defaultVariants: {
    columns: "1",
    gap: "2",
  },
  variants: {
    columns: {
      "1": "grid-cols-1",
      "2": "grid-cols-2",
      "3": "grid-cols-3",
      "4": "grid-cols-4",
      "6": "grid-cols-6",
      "12": "grid-cols-12",
    },
    gap: {
      "0": "gap-0",
      "1": "gap-1",
      "2": "gap-2",
      "3": "gap-3",
      "4": "gap-4",
      "6": "gap-6",
      "8": "gap-8",
    },
  },
});

type GridVariantProps = VariantProps<typeof gridVariants>;

export type GridColumns = 1 | 2 | 3 | 4 | 6 | 12;

export interface GridProps extends useRender.ComponentProps<"div"> {
  /** Number of equal columns, 1 by default. The count is fixed at every breakpoint. */
  columns?: GridColumns;
  /** Gap between rows and columns on the Tailwind spacing scale, `2` by default. */
  gap?: GridVariantProps["gap"];
}

/** A CSS grid of equal columns. Renders a `div`; `render` swaps the element. */
export function Grid({
  className,
  columns,
  gap,
  render,
  ...props
}: GridProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      gridVariants({
        columns: columns === undefined ? undefined : `${columns}`,
        gap,
      }),
      className,
    ),
    "data-slot": "grid",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}
