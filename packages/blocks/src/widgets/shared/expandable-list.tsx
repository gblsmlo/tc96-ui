'use client'

import { usePatternTexts } from '@tc96/patterns/locale/use-pattern-texts'
import { defaultWidgetTexts } from '@tc96/patterns/widgets/lib/texts'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { useState } from 'react'

/** Props that let a widget list collapse past a number of rows. */
export interface WidgetExpandProps {
  /**
   * Label of the button that collapses the list; no button when empty.
   * Defaults to `View less`.
   */
  collapseLabel?: ReactNode
  /** Initial state when the list is uncontrolled. Defaults to `false`. */
  defaultExpanded?: boolean
  /**
   * Label of the expand button; receives the number of hidden rows. Defaults
   * to `View all (+N)`.
   */
  expandLabel?: (hidden: number) => ReactNode
  /** Controls the expanded state. */
  expanded?: boolean
  /** Height in pixels of the scrollable area when expanded. Defaults to 420. */
  maxHeight?: number
  /** Called with the next state when the user expands or collapses. */
  onExpandedChange?: (expanded: boolean) => void
  /** Rows shown while collapsed. Defaults to 5. */
  visibleCount?: number
}

/** Props of `ExpandableList`. */
export interface ExpandableListProps<TItem> extends WidgetExpandProps {
  /**
   * Renders the rows it receives: the visible ones when collapsed, all of them
   * when expanded.
   */
  children: (items: readonly TItem[]) => ReactNode
  className?: string
  /** All items of the list. */
  items: readonly TItem[]
}

/** Rows shown by default while an expandable list is collapsed. */
const defaultVisibleCount = 5
/** Default height in pixels of an expanded list before it scrolls. */
const defaultExpandMaxHeight = 420

/**
 * Shows the first rows of a list with a fade and a button to reveal the rest
 * in a scroll area.
 */
export function ExpandableList<TItem>({
  children,
  className,
  collapseLabel: collapseLabelProp,
  defaultExpanded = false,
  expandLabel: expandLabelProp,
  expanded: controlledExpanded,
  items,
  maxHeight = defaultExpandMaxHeight,
  onExpandedChange,
  visibleCount = defaultVisibleCount,
}: Readonly<ExpandableListProps<TItem>>): ReactElement {
  const texts = usePatternTexts('widgets', defaultWidgetTexts)
  const collapseLabel = collapseLabelProp ?? texts.viewLess
  const expandLabel = expandLabelProp ?? texts.viewAll
  const [uncontrolledExpanded, setUncontrolledExpanded] =
    useState(defaultExpanded)
  const expanded = controlledExpanded ?? uncontrolledExpanded
  const hidden = Math.max(0, items.length - visibleCount)

  function setExpanded(next: boolean) {
    if (controlledExpanded === undefined) setUncontrolledExpanded(next)
    onExpandedChange?.(next)
  }

  if (hidden === 0)
    return (
      <div className={className} data-slot="expandable-list">
        {children(items)}
      </div>
    )

  if (!expanded)
    return (
      <div
        className={cn('relative', className)}
        data-expanded="false"
        data-slot="expandable-list"
      >
        {children(items.slice(0, visibleCount))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-linear-to-t from-35% from-card to-transparent">
          <Button
            className="pointer-events-auto"
            onClick={() => setExpanded(true)}
            size="sm"
            type="button"
            variant="outline"
          >
            {expandLabel(hidden)}
          </Button>
        </div>
      </div>
    )

  return (
    <div
      className={cn('grid gap-3', className)}
      data-expanded="true"
      data-slot="expandable-list"
    >
      <ScrollArea
        contentProps={{ className: 'pe-3' }}
        data-slot="expandable-list-scroll"
        viewportProps={{ style: { maxHeight } }}
      >
        {children(items)}
      </ScrollArea>
      {collapseLabel ? (
        <Button
          className="justify-self-center"
          onClick={() => setExpanded(false)}
          size="sm"
          type="button"
          variant="ghost"
        >
          {collapseLabel}
        </Button>
      ) : null}
    </div>
  )
}
