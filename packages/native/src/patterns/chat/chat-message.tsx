import type {
  ChatMessageContractProps,
  ChatMessageContractSide,
} from '@tc96/core/contracts/chat'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import { Pressable, type PressableProps, View } from 'react-native'
import { Text } from '../../components/text'
import { type Person, PersonMark } from '../../internal/person-mark'

const bubbleClasses: Record<ChatMessageContractSide, string> = {
  incoming: 'bg-foreground/4',
  outgoing: 'bg-foreground/12',
}

const cornerClasses: Record<ChatMessageContractSide, string> = {
  incoming: 'rounded-ss-md',
  outgoing: 'rounded-se-md',
}

export interface ChatMessageProps
  extends ChatMessageContractProps, Omit<PressableProps, 'children'> {
  /** A string becomes the text of the message. */
  children?: React.ReactNode
  className?: string
  /** The line under the message, such as the time and whether it was read. */
  footer?: string
  /** Draws the photo or the initials beside an incoming message. A `grouped` message keeps the space empty. */
  person?: Person
}

/**
 * One message. `incoming` starts at the start of the line and shows its author; `outgoing` goes to the end.
 * `onLongPress` opens what can be done with it. `bubble={false}` draws a long answer with no frame.
 */
export function ChatMessage({
  author,
  bubble = true,
  children,
  className,
  footer,
  grouped = false,
  onLongPress,
  onPress,
  person,
  side,
  ...props
}: ChatMessageProps): React.ReactElement {
  const own = side === 'outgoing'
  const pressable = Boolean(onPress ?? onLongPress)
  const isText = typeof children === 'string'
  const body = isText ? (
    <Text className="leading-[22px]" size="sm">
      {children}
    </Text>
  ) : (
    children
  )

  return (
    <View
      className={cn('flex-row gap-2', grouped ? 'pt-1' : 'pt-4', className)}
    >
      {!own && person ? (
        <View className={cn('w-8', author && 'pt-5')}>
          {grouped ? null : <PersonMark person={person} />}
        </View>
      ) : null}
      <Pressable
        accessible={isText || pressable}
        className={cn('flex-1 gap-1', own && 'items-end')}
        {...props}
        disabled={!pressable}
        onLongPress={onLongPress}
        onPress={onPress}
      >
        {!own && !grouped && author ? (
          <Text className="px-1" foreground="muted" size="xs" weight="medium">
            {author}
          </Text>
        ) : null}
        {bubble ? (
          <View
            className={cn(
              'max-w-[83%] self-start rounded-2xl px-3.5 py-2.5',
              bubbleClasses[side],
              !grouped && cornerClasses[side],
              own && 'self-end',
            )}
          >
            {body}
          </View>
        ) : (
          body
        )}
        {footer ? (
          <Text className="px-1" foreground="muted" size="xs">
            {footer}
          </Text>
        ) : null}
      </Pressable>
    </View>
  )
}
