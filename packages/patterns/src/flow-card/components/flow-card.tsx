'use client'

import type { useRender } from '@base-ui/react/use-render'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { cn } from '@tc96/utils'
import { cva } from 'class-variance-authority'
import type {
  ComponentProps,
  ComponentPropsWithoutRef,
  ReactElement,
} from 'react'

/** Class variants of the card root. */
export const flowCardVariants = cva('relative w-full min-w-0 gap-0', {
  defaultVariants: { selected: false },
  variants: {
    selected: {
      false: null,
      true: 'ring-2 ring-primary/40 ring-offset-2 ring-offset-background',
    },
  },
})

/** Props of `FlowCard`. */
export interface FlowCardProps extends useRender.ComponentProps<'article'> {
  /** Paints the card as selected and sets `data-state="selected"`. */
  selected?: boolean
}

export type FlowCardHeaderProps = ComponentProps<typeof CardHeader>
export type FlowCardMediaProps = ComponentProps<typeof IconFrame>
export type FlowCardHeadingProps = ComponentPropsWithoutRef<'div'>
export type FlowCardTitleProps = ComponentProps<typeof CardTitle>
export type FlowCardDescriptionProps = ComponentProps<typeof CardDescription>
export type FlowCardActionProps = ComponentProps<typeof CardAction>
export type FlowCardBodyProps = ComponentProps<typeof CardPanel>
export type FlowCardFooterProps = ComponentProps<typeof CardFooter>

/**
 * The structural card of a flow: an `article` with slots and no content props.
 * The consumer fills the slots.
 */
export function FlowCard({
  className,
  ref,
  render,
  selected = false,
  ...props
}: FlowCardProps): ReactElement {
  return (
    <Card
      className={cn(flowCardVariants({ selected }), className)}
      data-pattern="flow-card"
      data-state={selected ? 'selected' : undefined}
      ref={ref as ComponentProps<typeof Card>['ref']}
      render={render ?? <article />}
      {...props}
    />
  )
}

/** Top row holding the media, the heading and the action. */
export function FlowCardHeader({
  className,
  ...props
}: FlowCardHeaderProps): ReactElement {
  return (
    <CardHeader
      className={cn(
        'flex min-w-0 items-center gap-3 px-3 pt-3 pb-2 in-[[data-slot=card]:has(>[data-slot=card-panel])]:pb-2',
        className,
      )}
      {...props}
    />
  )
}

/** Rounded frame of the icon of the card. */
export function FlowCardMedia({
  className,
  ...props
}: FlowCardMediaProps): ReactElement {
  return <IconFrame className={className} shape="rounded" {...props} />
}

/** Column of the title and the description. */
export function FlowCardHeading({
  className,
  ...props
}: FlowCardHeadingProps): ReactElement {
  return (
    <div
      className={cn('flex min-w-0 flex-1 flex-col', className)}
      data-slot="flow-card-heading"
      {...props}
    />
  )
}

/** Title of the card, on one line. */
export function FlowCardTitle({
  className,
  ...props
}: FlowCardTitleProps): ReactElement {
  return (
    <CardTitle
      className={cn('truncate font-medium text-sm leading-5', className)}
      {...props}
    />
  )
}

/** Secondary text under the title, on one line. */
export function FlowCardDescription({
  className,
  ...props
}: FlowCardDescriptionProps): ReactElement {
  return (
    <CardDescription
      className={cn('truncate text-xs leading-5', className)}
      {...props}
    />
  )
}

/** Slot at the header end. */
export function FlowCardAction({
  className,
  ...props
}: FlowCardActionProps): ReactElement {
  return (
    <CardAction className={cn('shrink-0 self-center', className)} {...props} />
  )
}

/** Content between the header and the footer. */
export function FlowCardBody({
  className,
  ...props
}: FlowCardBodyProps): ReactElement {
  return (
    <CardPanel
      className={cn('flex flex-col gap-2 px-3 pt-0 pb-3 text-sm', className)}
      {...props}
    />
  )
}

/** Bottom row for the status, a measure and the owner. */
export function FlowCardFooter({
  className,
  ...props
}: FlowCardFooterProps): ReactElement {
  return (
    <CardFooter
      className={cn(
        'min-h-9 min-w-0 gap-2 px-3 py-2 text-xs in-[[data-slot=card]:has(>[data-slot=card-panel])]:pt-2',
        className,
      )}
      {...props}
    />
  )
}
