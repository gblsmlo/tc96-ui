import type {
  ChatStatusBarContractProps,
  ChatTypingIndicatorContractProps,
} from '@tc96/core/contracts/chat'
import { cn } from '@tc96/utils'
import * as React from 'react'
import {
  AccessibilityInfo,
  Animated,
  Easing,
  View,
  type ViewProps,
} from 'react-native'
import { Text } from '../../components/text'

interface ChatMarkProps extends Omit<ViewProps, 'children'> {
  children: string
  className?: string
}

/** The day of the messages under it. */
export function ChatDatePill({
  children,
  className,
  ...props
}: ChatMarkProps): React.ReactElement {
  return (
    <View
      className={cn(
        'mt-4 min-h-6 self-center justify-center rounded-full border border-border bg-popover px-2',
        className,
      )}
      {...props}
    >
      <Text role="heading" size="xs" weight="medium">
        {children}
      </Text>
    </View>
  )
}

/** A line across the conversation where the new messages start. */
export function ChatUnreadDivider({
  children,
  className,
  ...props
}: ChatMarkProps): React.ReactElement {
  return (
    <View
      className={cn('mt-4 flex-row items-center gap-3', className)}
      {...props}
    >
      <View className="h-px flex-1 bg-input" />
      <Text role="heading" size="xs" weight="medium">
        {children}
      </Text>
      <View className="h-px flex-1 bg-input" />
    </View>
  )
}

export interface ChatTypingIndicatorProps
  extends ChatTypingIndicatorContractProps, Omit<ViewProps, 'children'> {
  className?: string
}

const dots = [0, 1, 2]

function useTypingPulse() {
  const [progress] = React.useState(() => new Animated.Value(0))

  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(progress, {
        duration: 1400,
        easing: Easing.linear,
        toValue: 1,
        useNativeDriver: true,
      }),
    )
    let mounted = true
    void AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (mounted && !reduced) loop.start()
    })
    return () => {
      mounted = false
      loop.stop()
    }
  }, [progress])

  return progress
}

/** Three dots and who is typing. The dots stay still when the person asks for less motion. */
export function ChatTypingIndicator({
  className,
  label,
  ...props
}: ChatTypingIndicatorProps): React.ReactElement {
  const progress = useTypingPulse()

  return (
    <View
      accessible
      aria-live="polite"
      className={cn('flex-row items-center gap-2.5', className)}
      {...props}
    >
      <View
        aria-hidden
        className="flex-row gap-1 rounded-2xl rounded-es-md bg-muted/72 px-3 py-3.5"
      >
        {dots.map((dot) => (
          <Animated.View
            key={dot}
            style={{
              opacity: progress.interpolate({
                inputRange: [0, 0.12 + dot * 0.16, 0.36 + dot * 0.16, 1],
                outputRange: [0.4, 1, 0.4, 0.4],
              }),
            }}
          >
            <View className="size-1.5 rounded-full bg-muted-foreground" />
          </Animated.View>
        ))}
      </View>
      <Text className="shrink" foreground="muted" size="xs">
        {label}
      </Text>
    </View>
  )
}

export interface ChatStatusBarProps
  extends ChatStatusBarContractProps, Omit<ViewProps, 'children'> {
  /** A button at the end, such as one that tries again. */
  action?: React.ReactNode
  className?: string
}

/** A bar with the state of the whole conversation, such as being offline. */
export function ChatStatusBar({
  action,
  className,
  description,
  title,
  ...props
}: ChatStatusBarProps): React.ReactElement {
  return (
    <View
      className={cn(
        'flex-row items-center gap-3 border-border border-y bg-muted/72 px-5 py-2.5',
        className,
      )}
      {...props}
    >
      <View accessible aria-live="polite" className="flex-1 gap-1">
        <Text size="xs" weight="medium">
          {title}
        </Text>
        <Text foreground="muted" size="xs">
          {description}
        </Text>
      </View>
      {action}
    </View>
  )
}
