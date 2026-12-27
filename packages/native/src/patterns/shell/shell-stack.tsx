import { type NativeStackNavigationOptions, Stack } from 'expo-router'
import type * as React from 'react'

/**
 * The options of a screen that opens as a sheet, as tall as its content.
 * Android draws no header in a sheet, so the content holds the title on both platforms, and it takes no `flex-1`.
 */
export const shellSheetOptions: NativeStackNavigationOptions = {
  headerShown: false,
  presentation: 'formSheet',
  sheetAllowedDetents: 'fitToContents',
  sheetGrabberVisible: true,
}

export interface ShellStackProps extends React.ComponentProps<typeof Stack> {
  /** Draws the title large until the content scrolls, on iOS. */
  largeTitle?: boolean
}

/**
 * Screens that open one over the other, with the header, the back button and the back gesture of the platform.
 * It takes the `Stack.Screen` and `Stack.Protected` of `expo-router` as children, and its colors from `ShellTheme`.
 */
export function ShellStack({
  largeTitle = false,
  screenOptions,
  ...props
}: ShellStackProps): React.ReactElement {
  return (
    <Stack
      {...props}
      screenOptions={(screen) => ({
        headerBackButtonDisplayMode: 'minimal',
        headerLargeTitleEnabled: largeTitle,
        ...(typeof screenOptions === 'function'
          ? screenOptions(screen)
          : screenOptions),
      })}
    />
  )
}
