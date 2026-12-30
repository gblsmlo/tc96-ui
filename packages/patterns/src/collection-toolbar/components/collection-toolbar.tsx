'use client'

import {
  ToolbarGroup,
  Toolbar as ToolbarPrimitive,
} from '@tc96/primitives/toolbar'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultCollectionToolbarTexts } from '../lib/texts'

/** `plain` drops the frame; `default` keeps the border and background of the toolbar. */
export type CollectionToolbarMode = 'default' | 'plain'

export interface CollectionToolbarProps extends Omit<
  ComponentProps<typeof ToolbarPrimitive>,
  'children'
> {
  /** Content at the midpoint of the bar. */
  center?: ReactNode
  /** Content at the start of the bar. */
  left?: ReactNode
  /** Frame of the bar. Defaults to `plain`. */
  mode?: CollectionToolbarMode
  /** Content at the end of the bar. */
  right?: ReactNode
}

export type CollectionToolbarGroupProps = ComponentProps<typeof ToolbarGroup>

/** The bar above a collection, with `left`, `center` and `right` slots and arrow-key focus between its controls. On a phone, without `center`, what does not fit goes to the next line. */
export function CollectionToolbar({
  'aria-label': ariaLabelProp,
  center,
  className,
  left,
  mode = 'plain',
  right,
  ...props
}: Readonly<CollectionToolbarProps>): ReactElement {
  const texts = usePatternTexts(
    'collectionToolbar',
    defaultCollectionToolbarTexts,
  )
  const ariaLabel = ariaLabelProp ?? texts.toolbar
  const centered = center != null
  const spacer = centered ? (
    <div aria-hidden="true" className="flex-1 basis-0" />
  ) : null

  return (
    <ToolbarPrimitive
      aria-label={ariaLabel}
      className={cn(
        'min-h-9 items-center justify-between md:min-h-10',
        !centered && 'max-sm:flex-wrap',
        mode === 'plain' && 'rounded-none border-0 bg-transparent p-0',
        className,
      )}
      data-mode={mode}
      {...props}
    >
      {left != null ? (
        <ToolbarGroup
          className={centered ? 'min-w-0 flex-1 basis-0' : 'min-w-0'}
        >
          {left}
        </ToolbarGroup>
      ) : (
        spacer
      )}
      {centered ? (
        <ToolbarGroup className="shrink-0">{center}</ToolbarGroup>
      ) : null}
      {right != null ? (
        <ToolbarGroup
          className={
            centered
              ? 'flex-1 basis-0 justify-end'
              : 'ms-auto max-sm:max-w-full max-sm:flex-wrap max-sm:justify-end'
          }
        >
          {right}
        </ToolbarGroup>
      ) : (
        spacer
      )}
    </ToolbarPrimitive>
  )
}

/** Groups related controls of the toolbar so arrow keys move through them together. */
export function CollectionToolbarGroup(
  props: CollectionToolbarGroupProps,
): ReactElement {
  return <ToolbarGroup {...props} />
}
