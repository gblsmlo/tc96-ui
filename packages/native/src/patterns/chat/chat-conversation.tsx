import type { ChatConversationContractProps } from '@tc96/core/contracts/chat'
import { cn } from '@tc96/utils'
import * as React from 'react'
import { FlatList, View, type ViewProps } from 'react-native'
import { Button } from '../../components/button'
import { useKeyboardOverlap } from '../../internal/use-keyboard-overlap'

const nearLatest = 64

export interface ChatConversationProps<Message>
  extends ChatConversationContractProps, Omit<ViewProps, 'children'> {
  className?: string
  /** The field at the bottom, usually a `Composer`. It stays above the keyboard. */
  composer?: React.ReactNode
  /** Takes the place of the messages while there is none, such as a `StateSurface`. */
  empty?: React.ReactNode
  /** Content after the last message, such as a `ChatTypingIndicator`. */
  footer?: React.ReactNode
  keyExtractor: (message: Message) => string
  /** From the oldest to the newest. */
  messages: readonly Message[]
  /** Called near the oldest message, to load the ones before it. */
  onReachStart?: () => void
  /** Draws a message. `previous` is the one above it, to group the ones of the same author or to mark a new day. */
  renderMessage: (
    message: Message,
    previous: Message | undefined,
  ) => React.ReactElement
}

/**
 * The messages of a conversation, drawn as the person scrolls and starting at the newest, with a button that goes back to it.
 * It fills its parent, such as a `ShellScreen` with `scroll={false}`.
 */
export function ChatConversation<Message>({
  className,
  composer,
  empty,
  footer,
  jumpLabel,
  keyExtractor,
  label,
  messages,
  onReachStart,
  renderMessage,
  ...props
}: ChatConversationProps<Message>): React.ReactElement {
  const root = React.useRef<React.ComponentRef<typeof View>>(null)
  const list = React.useRef<FlatList<Message>>(null)
  const [away, setAway] = React.useState(false)
  const paddingBottom = useKeyboardOverlap(root)
  const newestFirst = React.useMemo(() => [...messages].reverse(), [messages])

  return (
    <View
      className={cn('flex-1', className)}
      {...props}
      ref={root}
      style={[props.style, { paddingBottom }]}
    >
      <View className="flex-1">
        {messages.length === 0 ? (
          <View className="flex-1 justify-center p-4">
            {empty}
            {footer}
          </View>
        ) : (
          <FlatList
            ListHeaderComponent={footer ? <View>{footer}</View> : undefined}
            ListHeaderComponentClassName="pt-4"
            aria-label={label}
            contentContainerClassName="p-4"
            data={newestFirst}
            inverted
            keyExtractor={keyExtractor}
            keyboardDismissMode="on-drag"
            keyboardShouldPersistTaps="handled"
            maintainVisibleContentPosition={{
              autoscrollToTopThreshold: nearLatest,
              minIndexForVisible: 0,
            }}
            onEndReached={onReachStart}
            onScroll={({ nativeEvent }) =>
              setAway(nativeEvent.contentOffset.y > nearLatest)
            }
            ref={list}
            // An inverted list reverses what a row draws, unless one view holds it all.
            renderItem={({ index, item }) => (
              <View>{renderMessage(item, newestFirst[index + 1])}</View>
            )}
          />
        )}
        {away && messages.length > 0 ? (
          <View
            className="absolute inset-x-0 bottom-3 items-center"
            pointerEvents="box-none"
          >
            <Button
              className="self-center"
              onPress={() =>
                list.current?.scrollToOffset({ animated: true, offset: 0 })
              }
              size="sm"
              variant="outline"
            >
              {jumpLabel}
            </Button>
          </View>
        ) : null}
      </View>
      {composer ? <View className="px-3 py-2">{composer}</View> : null}
    </View>
  )
}
