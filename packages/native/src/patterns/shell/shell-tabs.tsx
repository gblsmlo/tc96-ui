import {
  NativeTabs,
  type NativeTabsProps,
  type NativeTabsTriggerIconProps,
} from 'expo-router/native-tabs'
import type * as React from 'react'
import { useCSSVariable } from 'uniwind'

export interface ShellTab {
  /** A short text over the icon, such as a count. */
  badge?: string
  /** The icon of each platform, as `NativeTabs.Trigger.Icon` takes it: `sf` on iOS, `md` or `drawable` on Android, `src` on both. */
  icon: NativeTabsTriggerIconProps
  label: string
  /** The name of the route, a file or a folder beside the layout. */
  name: string
}

export interface ShellTabsProps extends Pick<
  NativeTabsProps,
  'backBehavior' | 'hidden' | 'minimizeBehavior'
> {
  /** From two to five, the most Android shows. Adding or removing one while the app runs starts the navigation again. */
  tabs: readonly ShellTab[]
}

const color = (value: string | number | undefined) =>
  typeof value === 'string' ? value : undefined

/** The main places of the app, in the tab bar of the platform. A tab whose screens open others holds a `ShellStack`. */
export function ShellTabs({
  tabs,
  ...props
}: ShellTabsProps): React.ReactElement {
  const [accent, background, destructive, muted, primary] = useCSSVariable([
    '--color-accent',
    '--color-background',
    '--color-destructive',
    '--color-muted-foreground',
    '--color-primary',
  ]).map(color)

  return (
    <NativeTabs
      {...props}
      backgroundColor={background}
      badgeBackgroundColor={destructive}
      badgeTextColor="#ffffff"
      iconColor={{ default: muted, selected: primary }}
      indicatorColor={accent}
      labelStyle={{ default: { color: muted }, selected: { color: primary } }}
      rippleColor={accent}
      tintColor={primary}
    >
      {tabs.map(({ badge, icon, label, name }) => (
        <NativeTabs.Trigger key={name} name={name}>
          <NativeTabs.Trigger.Icon {...icon} />
          <NativeTabs.Trigger.Label>{label}</NativeTabs.Trigger.Label>
          {badge ? (
            <NativeTabs.Trigger.Badge>{badge}</NativeTabs.Trigger.Badge>
          ) : null}
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  )
}
