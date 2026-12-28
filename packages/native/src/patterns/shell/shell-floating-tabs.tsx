import { cn } from '@tc96/utils'
import {
  type BottomTabBarProps,
  type JSTabsProps,
  Tabs,
} from 'expo-router/js-tabs'
import * as React from 'react'
import { Pressable, View } from 'react-native'
import { useCSSVariable } from 'uniwind'
import { Badge } from '../../components/badge'
import { Text } from '../../components/text'
import { type ShellBarSpace, ShellBarSpaceContext } from './shell-bar-space'
import type { ShellTab } from './shell-tabs'

export interface ShellFloatingTabIcon {
  /** The color of the tab in its present state. */
  color: string | undefined
  selected: boolean
  size: number
}

export interface ShellFloatingTab extends Omit<ShellTab, 'icon'> {
  /** Draws the icon with the color and the size of the bar. */
  icon: (state: ShellFloatingTabIcon) => React.ReactNode
}

export interface ShellFloatingTabsProps extends Pick<
  JSTabsProps,
  'backBehavior'
> {
  /** Takes the bar away, such as on a screen that needs the whole height. */
  hidden?: boolean
  /** From two to five, so that each label fits. */
  tabs: readonly ShellFloatingTab[]
}

const iconSize = 24

interface FloatingBarProps extends BottomTabBarProps {
  onSpaceChange: (space: ShellBarSpace) => void
  tabs: readonly ShellFloatingTab[]
}

function FloatingBar({
  emitter,
  insets,
  navigateToTab,
  onSpaceChange,
  state,
  tabs,
}: FloatingBarProps): React.ReactElement {
  const [muted, primary] = useCSSVariable([
    '--color-muted-foreground',
    '--color-primary',
  ])
  const [barHeight, setBarHeight] = React.useState(0)
  const bottom = Math.max(insets.bottom + 8, 16)

  React.useEffect(() => {
    if (barHeight > 0)
      onSpaceChange({ height: barHeight + bottom, inset: insets.bottom })
  }, [barHeight, bottom, insets.bottom, onSpaceChange])

  return (
    <View
      className="absolute inset-x-0 items-center"
      pointerEvents="box-none"
      style={{
        bottom,
        paddingLeft: Math.max(insets.left, 16),
        paddingRight: Math.max(insets.right, 16),
      }}
    >
      <View
        className="w-full max-w-md flex-row gap-1 rounded-2xl border border-border bg-popover p-1 shadow-(shadow:--popover-shadow)"
        onLayout={({ nativeEvent }) => setBarHeight(nativeEvent.layout.height)}
        role="tablist"
      >
        {tabs.map(({ badge, icon, label, name }) => {
          const route = state.routes.find((each) => each.name === name)
          if (!route) return null
          const selected = state.routes[state.index]?.key === route.key
          const color = selected ? primary : muted
          return (
            <Pressable
              accessibilityState={{ selected }}
              className={cn(
                'min-h-13 flex-1 items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 active:bg-accent',
                selected && 'bg-accent',
              )}
              key={name}
              onPress={() => {
                const event = emitter.emit({
                  canPreventDefault: true,
                  target: route.key,
                  type: 'tabPress',
                })
                if (!selected && !event.defaultPrevented)
                  navigateToTab(route.key)
              }}
              role="tab"
            >
              <View aria-hidden>
                {icon({
                  color: typeof color === 'string' ? color : undefined,
                  selected,
                  size: iconSize,
                })}
              </View>
              <Text
                className={selected ? 'text-primary' : 'text-muted-foreground'}
                size="xs"
                truncate
                weight="medium"
              >
                {label}
              </Text>
              {badge ? (
                <Badge
                  className="absolute start-1/2 top-0.5 ms-1.5 rounded-full"
                  variant="destructive"
                >
                  {badge}
                </Badge>
              ) : null}
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

/**
 * The main places of the app, in a bar that floats over the content, the same on both platforms.
 * On Android the bar covers a sheet opened inside a tab, so the screens with `shellSheetOptions` go in a `ShellStack` around the tabs.
 */
export function ShellFloatingTabs({
  hidden = false,
  tabs,
  ...props
}: ShellFloatingTabsProps): React.ReactElement {
  const [space, setSpace] = React.useState<ShellBarSpace | null>(null)

  return (
    <ShellBarSpaceContext.Provider value={hidden ? null : space}>
      <Tabs
        {...props}
        screenOptions={{ headerShown: false }}
        tabBar={(bar) =>
          hidden ? null : (
            <FloatingBar {...bar} onSpaceChange={setSpace} tabs={tabs} />
          )
        }
      >
        {tabs.map(({ label, name }) => (
          <Tabs.Screen key={name} name={name} options={{ title: label }} />
        ))}
      </Tabs>
    </ShellBarSpaceContext.Provider>
  )
}
