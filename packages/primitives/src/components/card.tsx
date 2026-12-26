'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import type React from 'react'
import { cn } from '@tc96/utils'

export const cardDensities = ['compact', 'medium', 'comfortable'] as const
export type CardDensity = (typeof cardDensities)[number]

const cardDensityClassNames: Record<CardDensity, string> = {
  compact: '[--card-space:--spacing(4)]',
  medium: '[--card-space:--spacing(5)]',
  comfortable: '[--card-space:--spacing(6)]',
}

export interface CardProps extends useRender.ComponentProps<'div'> {
  /** 16, 20 or 24px of inner space in `CardHeader`, `CardPanel` and `CardFooter`. Defaults to `comfortable`. A nested `Card` keeps its own. */
  density?: CardDensity
}

/** A bordered, rounded surface that stacks its parts in a column. Compose it with `CardHeader`, `CardPanel` and `CardFooter`; the paddings of each part adjust to the neighbours it has. The radius is `--card-radius`, or `--radius-lg` when it is not set. Pass `render` to draw another element. */
export function Card({
  className,
  density = 'comfortable',
  render,
  ...props
}: CardProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      'relative flex flex-col rounded-(--card-radius,var(--radius-lg)) border bg-card not-dark:bg-clip-padding text-card-foreground shadow-(shadow:--card-shadow)',
      cardDensityClassNames[density],
      className,
    ),
    'data-density': density,
    'data-slot': 'card',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** A surface that groups several `Card`s (or a table) into one rounded frame, with a muted background behind them. Direct `Card` children lose their own shadow and join into the frame edges. */
export function CardFrame({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'relative flex flex-col rounded-2xl border bg-card not-dark:bg-clip-padding text-card-foreground shadow-(shadow:--card-shadow) [--clip-bottom:-1rem] [--clip-top:-1rem] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:bg-muted/72 has-data-[slot=table-container]:overflow-hidden *:data-[slot=card]:-m-px *:data-[slot=card]:rounded-2xl *:data-[slot=table-container]:-m-px *:data-[slot=table-container]:w-[calc(100%+2px)] *:not-first:data-[slot=card]:rounded-t-xl *:not-last:data-[slot=card]:rounded-b-xl *:data-[slot=card]:bg-clip-padding *:data-[slot=card]:shadow-none *:data-[slot=card]:before:hidden *:not-first:data-[slot=card]:before:rounded-t-[calc(var(--radius-xl)-1px)] *:not-last:data-[slot=card]:before:rounded-b-[calc(var(--radius-xl)-1px)] *:data-[slot=card]:[clip-path:inset(var(--clip-top)_1px_var(--clip-bottom)_1px_round_calc(var(--radius-2xl)-1px))] *:data-[slot=card]:last:[--clip-bottom:1px] *:data-[slot=card]:first:[--clip-top:1px]',
      className,
    ),
    'data-slot': 'card-frame',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The header row of a `CardFrame`: a grid for `CardFrameTitle` and `CardFrameDescription`, with a second column when a `CardFrameAction` is present. */
export function CardFrameHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'relative flex grid auto-rows-min grid-rows-[auto_auto] flex-col items-start gap-x-4 px-6 py-4 has-data-[slot=card-frame-action]:grid-cols-[1fr_auto]',
      className,
    ),
    'data-slot': 'card-frame-header',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The title of a `CardFrame`, in `font-semibold` and small text. */
export function CardFrameTitle({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('self-center font-semibold text-sm', className),
    'data-slot': 'card-frame-title',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The muted supporting text under a `CardFrameTitle`. */
export function CardFrameDescription({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('self-center text-muted-foreground text-sm', className),
    'data-slot': 'card-frame-description',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** A slot at the end of a `CardFrameHeader`, aligned to the end, for a button or a menu. */
export function CardFrameAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'col-start-2 nth-3:row-span-2 nth-3:row-start-1 inline-flex self-center justify-self-end',
      className,
    ),
    'data-slot': 'card-frame-action',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The footer of a `CardFrame`, with the same horizontal padding as its header. */
export function CardFrameFooter({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('px-6 py-4', className),
    'data-slot': 'card-frame-footer',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The header of a `Card`: a grid for `CardTitle` and `CardDescription`, with a second column when a `CardAction` is present. It tightens its bottom padding when a `CardPanel` follows. */
export function CardHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-(--card-space,--spacing(6)) in-[[data-slot=card]:has(>[data-slot=card-panel])]:pb-4 has-data-[slot=card-action]:grid-cols-[1fr_auto]',
      className,
    ),
    'data-slot': 'card-header',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The title of a `Card`, in the heading font at `text-lg`. A `div`, since the heading level depends on the page: pass `render={<h2 />}`, or the level that fits, to make it a heading. */
export function CardTitle({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('font-heading font-semibold text-lg leading-none', className),
    'data-slot': 'card-title',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The muted supporting text under a `CardTitle`. */
export function CardDescription({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('text-muted-foreground text-sm', className),
    'data-slot': 'card-description',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** A slot at the end of a `CardHeader`, spanning both rows and aligned to the top end, for a button or a menu. */
export function CardAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'col-start-2 row-span-2 row-start-1 inline-flex self-start justify-self-end',
      className,
    ),
    'data-slot': 'card-action',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The body of a `Card`, filling the free height. It drops its top padding after a header and its bottom padding before a footer, unless they draw a border. Also exported as `CardContent`. */
export function CardPanel({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex-1 p-(--card-space,--spacing(6)) in-[[data-slot=card]:has(>[data-slot=card-header]:not(.border-b))]:pt-0 in-[[data-slot=card]:has(>[data-slot=card-footer]:not(.border-t))]:pb-0',
      className,
    ),
    'data-slot': 'card-panel',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The footer of a `Card`, a row that centers its items vertically. It tightens its top padding when a `CardPanel` precedes it. */
export function CardFooter({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex items-center p-(--card-space,--spacing(6)) in-[[data-slot=card]:has(>[data-slot=card-panel])]:pt-4',
      className,
    ),
    'data-slot': 'card-footer',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

export { CardPanel as CardContent }
