import type {
  TabsContractProps,
  TabsListContractProps,
  TabsSize,
  TabsVariant,
} from '@tc96/core/contracts/tabs'
import { cn } from '@tc96/utils'
import * as React from 'react'
import {
  Pressable,
  type PressableProps,
  View,
  type ViewProps,
} from 'react-native'
import { LabelText } from '../../internal/label-text'
import { TextClassContext } from '../../internal/text-class-context'
import { touchInset } from '../../internal/touch-inset'
import { useControlled } from '../../internal/use-controlled'

const TabsContext = React.createContext<{
  select: (value: string) => void
  selected: string | undefined
}>({ select: () => {}, selected: undefined })

const TabsListContext = React.createContext<Required<TabsListContractProps>>({
  size: 'default',
  variant: 'default',
})

export interface TabsProps extends TabsContractProps, ViewProps {
  className?: string
}

/** The root of a set of tabs: a `TabsList` over the panel of the selected tab. Give it a `defaultValue`, or `value` and `onValueChange`. */
export function Tabs({
  className,
  defaultValue,
  onValueChange,
  value,
  ...props
}: TabsProps): React.ReactElement {
  const [selected, select] = useControlled<string | undefined>(
    value,
    defaultValue,
    (next) => next !== undefined && onValueChange?.(next),
  )

  return (
    <TabsContext.Provider value={{ select, selected }}>
      <View className={cn('gap-2', className)} {...props} />
    </TabsContext.Provider>
  )
}

const listClasses: Record<TabsVariant, string> = {
  default: 'rounded-lg bg-muted p-0.5',
  underline: 'py-1',
}

export interface TabsListProps extends TabsListContractProps, ViewProps {
  className?: string
}

/** The row of tabs. Name it with `aria-label`. `underline` draws a line under the selected tab instead of a pill. */
export function TabsList({
  className,
  size = 'default',
  variant = 'default',
  ...props
}: TabsListProps): React.ReactElement {
  return (
    <TabsListContext.Provider value={{ size, variant }}>
      <View
        className={cn(
          'flex-row items-center gap-0.5 self-start',
          listClasses[variant],
          className,
        )}
        role="tablist"
        {...props}
      />
    </TabsListContext.Provider>
  )
}

const tabSizes: Record<TabsSize, string> = {
  default: 'min-h-8.5 px-2.5',
  lg: 'min-h-9.5 px-3',
  sm: 'min-h-7.5 px-2',
}

const tabHeights: Record<TabsSize, number> = { default: 34, lg: 38, sm: 30 }

const selectedTabs: Record<TabsVariant, string> = {
  default: 'bg-background dark:bg-input',
  underline: 'rounded-none border-b-2 border-b-primary',
}

export interface TabsTabProps extends Omit<
  PressableProps,
  'children' | 'disabled'
> {
  children?: React.ReactNode
  className?: string
  disabled?: boolean
  /** Selects the `TabsPanel` with the same `value`. */
  value: string
}

/** One tab. A string becomes its label; a tab that holds only an icon needs `aria-label`. */
export function TabsTab({
  children,
  className,
  disabled = false,
  value,
  ...props
}: TabsTabProps): React.ReactElement {
  const { select, selected } = React.useContext(TabsContext)
  const { size, variant } = React.useContext(TabsListContext)
  const active = selected === value
  const inset = touchInset(tabHeights[size])

  return (
    <TextClassContext.Provider
      value={active ? 'text-foreground' : 'text-muted-foreground'}
    >
      <Pressable
        accessibilityState={{ disabled, selected: active }}
        className={cn(
          'grow flex-row items-center justify-center gap-1.5 rounded-md border border-transparent active:bg-accent',
          tabSizes[size],
          active && selectedTabs[variant],
          disabled && 'opacity-64',
          className,
        )}
        hitSlop={{ bottom: inset, top: inset }}
        role="tab"
        {...props}
        disabled={disabled}
        onPress={(event) => {
          props.onPress?.(event)
          if (!active) select(value)
        }}
      >
        <LabelText>{children}</LabelText>
      </Pressable>
    </TextClassContext.Provider>
  )
}

export interface TabsPanelProps extends ViewProps {
  className?: string
  value: string
}

/** The content of one tab, mounted only while the tab is selected. */
export function TabsPanel({
  value,
  ...props
}: TabsPanelProps): React.ReactElement | null {
  const { selected } = React.useContext(TabsContext)
  return selected === value ? <View {...props} /> : null
}
