'use client'

import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { ChatBubbleReactions } from './chat-bubble'
import {
  ChatMessageBubble,
  type ChatMessageBubbleProps,
} from './chat-message-bubble'
import {
  ChatMessageAvatar,
  ChatMessageContent,
  ChatMessageFooter,
  ChatMessageHeader,
  ChatMessageLayout,
  type ChatMessageLayoutProps,
} from './chat-message-layout'
import { ChatMessageText } from './chat-message-text'

type ChatMessageAnimationProps = Pick<
  ChatMessageBubbleProps,
  'animateEntrance' | 'highlighted' | 'onAnimationComplete'
>

export type ChatMessageProps = Omit<
  ChatMessageLayoutProps,
  'align' | 'children'
> &
  ChatMessageAnimationProps & {
    /** `outgoing` aligns the message to the end and omits the author and avatar; `incoming` aligns it to the start. */
    side: 'incoming' | 'outgoing'
    /** Author name above an incoming message. Shown only when the message is not `grouped`. */
    author?: ReactNode
    /** Avatar beside an incoming message. The column is kept for a `grouped` message, which leaves it empty so bubbles stay aligned. */
    avatar?: ReactNode
    /** What the top of the avatar lines up with: the `content`, such as the bubble, or the `author` line above it, for an answer with no bubble, whose author then starts at the edge of the content. Defaults to `content`. */
    avatarAlign?: 'author' | 'content' | undefined
    /** Marks a message that continues a run from the same author: no author line and no avatar, and the bubble has every corner rounded. */
    grouped?: boolean
    /** Hides the author, avatar and bubble (`invisible`) but keeps their space, for the original while a copy of it is shown elsewhere. */
    lifted?: boolean
    /** The content. A string is rendered as `ChatMessageText`; any other node is rendered as is inside the bubble. */
    children: ReactNode
    /** Hover actions beside the bubble, such as a `ChatMessageActionToolbar`. Shown only when `bubble` is on. */
    actions?: ReactNode
    /** Reaction chips, wrapped in `ChatBubbleReactions` under the bubble. */
    reactions?: ReactNode
    /** Details under the message, such as the time, wrapped in `ChatMessageFooter`. */
    footer?: ReactNode
    /** Wraps the content in a `ChatMessageBubble`. With `false` the content is rendered bare, for a custom surface; `actions` is then not shown. Defaults to `true`. */
    bubble?: boolean
    /** Extra props for the bubble, except those the message sets itself. */
    bubbleProps?: Omit<
      ChatMessageBubbleProps,
      'side' | 'firstInGroup' | 'children' | keyof ChatMessageAnimationProps
    >
  }

/** One message of a conversation: author, avatar, bubble with its content, reactions and footer, laid out by `side`. */
export function ChatMessage({
  side,
  author,
  avatar,
  avatarAlign = 'content',
  grouped = false,
  lifted = false,
  children,
  actions,
  reactions,
  footer,
  bubble = true,
  bubbleProps,
  animateEntrance,
  highlighted,
  onAnimationComplete,
  ...props
}: ChatMessageProps): ReactElement {
  const own = side === 'outgoing'
  return (
    <ChatMessageLayout align={own ? 'end' : 'start'} {...props}>
      {!own && !grouped && author && (
        <ChatMessageHeader
          className={cn(
            avatarAlign === 'author' && 'px-0',
            lifted && 'invisible',
          )}
        >
          {author}
        </ChatMessageHeader>
      )}
      {!own && avatar && (
        <ChatMessageAvatar
          className={cn(
            avatarAlign === 'author' && 'row-span-2 row-start-1',
            lifted && 'invisible',
          )}
        >
          {!grouped && avatar}
        </ChatMessageAvatar>
      )}
      <ChatMessageContent>
        {bubble ? (
          <div
            className={cn(
              'flex w-full min-w-0 items-center gap-2',
              own && 'flex-row-reverse',
            )}
          >
            <div className="relative min-w-0 max-w-[83%] shrink">
              <ChatMessageBubble
                {...bubbleProps}
                side={side}
                firstInGroup={!grouped}
                animateEntrance={animateEntrance}
                highlighted={highlighted}
                onAnimationComplete={onAnimationComplete}
                className={cn(lifted && 'invisible', bubbleProps?.className)}
              >
                {typeof children === 'string' ? (
                  <ChatMessageText text={children} />
                ) : (
                  children
                )}
              </ChatMessageBubble>
            </div>
            {actions}
          </div>
        ) : (
          children
        )}
        {reactions && <ChatBubbleReactions>{reactions}</ChatBubbleReactions>}
        {footer && <ChatMessageFooter>{footer}</ChatMessageFooter>}
      </ChatMessageContent>
    </ChatMessageLayout>
  )
}
