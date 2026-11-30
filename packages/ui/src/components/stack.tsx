"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "@tc96/utils";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

export const stackVariants = cva("flex", {
  defaultVariants: {
    direction: "column",
    gap: "2",
  },
  variants: {
    align: {
      baseline: "items-baseline",
      center: "items-center",
      end: "items-end",
      start: "items-start",
      stretch: "items-stretch",
    },
    direction: {
      column: "flex-col",
      row: "flex-row",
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
    justify: {
      between: "justify-between",
      center: "justify-center",
      end: "justify-end",
      start: "justify-start",
    },
    wrap: {
      true: "flex-wrap",
    },
  },
});

type StackVariantProps = VariantProps<typeof stackVariants>;

export interface StackProps extends useRender.ComponentProps<"div"> {
  align?: StackVariantProps["align"];
  direction?: StackVariantProps["direction"];
  gap?: StackVariantProps["gap"];
  justify?: StackVariantProps["justify"];
  wrap?: StackVariantProps["wrap"];
}

export function Stack({
  align,
  className,
  direction,
  gap,
  justify,
  render,
  wrap,
  ...props
}: StackProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      stackVariants({ align, direction, gap, justify, wrap }),
      className,
    ),
    "data-slot": "stack",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}
