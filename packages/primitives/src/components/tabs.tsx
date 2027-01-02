'use client'

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs'
import * as React from 'react'
import { cn } from '@tc96/utils'
import {
  type SegmentedControlSize,
  segmentedControlIndicatorSurfaceClassName,
  segmentedControlItemLayoutClassName,
  segmentedControlItemSizeClassNames,
} from '@tc96/primitives/segmented-control'

type TabsVariant = 'default' | 'underline'
type TabsSize = SegmentedControlSize

const TabsListContext: React.Context<TabsSize> =
  React.createContext<TabsSize>('default')

/**
 * The root of a set of tabs. Lays the list and the panel out in a column, or in a row when `orientation="vertical"`.
 * Uncontrolled with `defaultValue`, or controlled with `value` and `onValueChange`. Arrow keys move between tabs.
 */
export function Tabs({
  className,
  ...props
}: TabsPrimitive.Root.Props): React.ReactElement {
  return (
    <TabsPrimitive.Root
      className={cn(
        'flex flex-col gap-2 data-[orientation=vertical]:flex-row',
        className,
      )}
      data-slot="tabs"
      {...props}
    />
  )
}

export interface TabsListProps extends TabsPrimitive.List.Props {
  /** The size of every tab in the list, unless a tab sets its own. */
  size?: TabsSize
  /** `"default"` draws a muted pill with a raised indicator; `"underline"` draws plain tabs with a line under the active one. */
  variant?: TabsVariant
}

/**
 * The row (or column) of tabs, with an indicator that slides to the active tab.
 * It sets `data-size` and passes its size down to every `TabsTab`.
 */
export function TabsList({
  variant = 'default',
  size = 'default',
  className,
  children,
  ...props
}: TabsListProps): React.ReactElement {
  return (
    <TabsPrimitive.List
      className={cn(
        'relative z-0 flex w-fit items-center justify-center gap-x-0.5',
        'data-[orientation=vertical]:flex-col',
        variant === 'default'
          ? 'rounded-lg bg-muted p-0.5 text-muted-foreground'
          : 'text-muted-foreground data-[orientation=vertical]:px-1 data-[orientation=horizontal]:py-1 *:data-[slot=tabs-tab]:hover:bg-accent',
        className,
      )}
      data-size={size}
      data-slot="tabs-list"
      {...props}
    >
      <TabsListContext.Provider value={size}>
        {children}
      </TabsListContext.Provider>
      <TabsPrimitive.Indicator
        className={cn(
          'absolute bottom-0 left-0 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) -translate-y-(--active-tab-bottom) transition-[width,translate] duration-normal ease-in-out motion-reduce:transition-none',
          variant === 'underline'
            ? 'z-10 bg-primary data-[orientation=horizontal]:h-0.5 data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:-translate-x-px data-[orientation=horizontal]:translate-y-px'
            : cn('-z-1', segmentedControlIndicatorSurfaceClassName),
        )}
        data-slot="tab-indicator"
      />
    </TabsPrimitive.List>
  )
}

export interface TabsTabProps extends TabsPrimitive.Tab.Props {
  /** Overrides the size set by the `TabsList`. */
  size?: TabsSize
}

/** One tab button. Its `value` selects the `TabsPanel` with the same `value`. Also exported as `TabsTrigger`. */
export function TabsTab({
  className,
  size,
  ...props
}: TabsTabProps): React.ReactElement {
  const contextSize: TabsSize = React.useContext(TabsListContext)
  const resolvedSize: TabsSize = size ?? contextSize

  return (
    <TabsPrimitive.Tab
      className={cn(
        'relative flex shrink-0 grow cursor-pointer items-center justify-center whitespace-nowrap rounded-md border border-transparent font-medium text-base outline-none transition-[color,background-color,box-shadow] hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring data-disabled:pointer-events-none data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-active:text-foreground data-disabled:opacity-64 sm:text-sm',
        segmentedControlItemLayoutClassName,
        segmentedControlItemSizeClassNames[resolvedSize],
        className,
      )}
      data-size={resolvedSize}
      data-slot="tabs-tab"
      {...props}
    />
  )
}

/** The content of one tab, shown while its `value` is active. Also exported as `TabsContent`. */
export function TabsPanel({
  className,
  ...props
}: TabsPrimitive.Panel.Props): React.ReactElement {
  return (
    <TabsPrimitive.Panel
      className={cn('flex-1 outline-none', className)}
      data-slot="tabs-content"
      {...props}
    />
  )
}

export {
  TabsPrimitive,
  TabsTab as TabsTrigger,
  TabsPanel as TabsContent,
  type TabsSize,
  type TabsVariant,
}
