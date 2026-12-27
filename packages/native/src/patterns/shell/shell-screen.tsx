import { cn } from '@tc96/utils'
import * as React from 'react'
import { Platform, RefreshControl, ScrollView, View } from 'react-native'
import { SafeAreaView } from 'react-native-screens/experimental'
import { ShellBarSpaceContext } from './shell-bar-space'

const contentPadding = 16

export interface ShellScreenProps {
  children: React.ReactNode
  /** Classes of the content, such as a gap or a padding. */
  className?: string
  /** Lets the person pull the screen down to load it again. It needs `scroll`. */
  onRefresh?: () => void
  /** Shows the indicator of `onRefresh` while the data loads. */
  refreshing?: boolean
  /** Turn it off for content that scrolls on its own, such as a `FlatList`, or that fills the screen. The content then starts with no padding. */
  scroll?: boolean
  testID?: string
  /** Keeps the content below the status bar, for a screen with no header. */
  topInset?: boolean
}

/** The content of one screen: its padding, its scroll and the space the system bars take. */
export function ShellScreen({
  children,
  className,
  onRefresh,
  refreshing = false,
  scroll = true,
  testID,
  topInset = false,
}: ShellScreenProps): React.ReactElement {
  const bar = React.useContext(ShellBarSpaceContext)
  const ios = Platform.OS === 'ios'
  const safe = (content: React.ReactNode, id?: string) => (
    <SafeAreaView
      edges={{ bottom: !bar, top: topInset }}
      insetType="system"
      style={{ flex: 1 }}
      testID={id}
    >
      {content}
    </SafeAreaView>
  )
  if (!scroll)
    return safe(
      <View className={cn('flex-1 bg-background', className)}>{children}</View>,
      testID,
    )

  const content = (
    <ScrollView
      automaticallyAdjustKeyboardInsets
      className="flex-1 bg-background"
      contentContainerClassName={cn('grow gap-4 p-4', className)}
      contentContainerStyle={
        bar && {
          paddingBottom: contentPadding + bar.height - (ios ? bar.inset : 0),
        }
      }
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      refreshControl={
        onRefresh ? (
          <RefreshControl
            colorsClassName="accent-primary"
            onRefresh={onRefresh}
            progressBackgroundColorClassName="accent-popover"
            refreshing={refreshing}
            tintColorClassName="accent-muted-foreground"
          />
        ) : undefined
      }
      testID={testID}
    >
      {children}
    </ScrollView>
  )
  // iOS adds the space of the bars to the scroll view itself, which has to be the first view of the screen for that.
  return ios ? content : safe(content)
}
