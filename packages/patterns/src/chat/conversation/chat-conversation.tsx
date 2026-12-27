'use client'

import { ScrollArea } from '@tc96/primitives/scroll-area'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { ChatJumpToLatestButton } from './chat-jump-to-latest-button'
import type { ChatScrollController } from './hooks/use-chat-scroll'

export type ChatConversationProps = ComponentProps<'div'> & {
  /** The controller from `useChatScroll`; it owns the viewport ref and the jump button state. */
  scroll: ChatScrollController
  /** Accessible name of the message log. */
  label: string
  /** Content of the jump-to-latest button, shown while the user is scrolled away from the end. */
  jumpLabel: ReactNode
  /** Classes for the element that wraps the messages, which has horizontal and bottom padding. */
  contentClassName?: string
  /** Content rendered over the conversation, outside the scroll area. */
  overlay?: ReactNode
  /** Makes the scroll area `inert` and hides the jump button, for a conversation that must not be used right now. */
  inactive?: boolean
  /** "off" when the caller announces arrivals itself, e.g. so paged-in history isn't read out. */
  live?: 'polite' | 'off'
}

/** The scrollable message log (`role="log"`) whose content fades out at the edges on any surface, and a button to jump back to the latest message. The parent must give it a height. */
export function ChatConversation({
  scroll,
  label,
  jumpLabel,
  contentClassName,
  children,
  overlay,
  inactive = false,
  live,
  className,
  ...props
}: ChatConversationProps): ReactElement {
  return (
    <div
      data-slot="chat-conversation"
      className={cn('relative isolate flex min-h-0 flex-1 flex-col', className)}
      {...props}
    >
      <ScrollArea
        className="touch-auto"
        contentProps={{ className: cn('px-4 pb-4', contentClassName) }}
        inert={inactive}
        overscrollContain
        scrollFade
        viewportProps={{
          'aria-label': label,
          'aria-live': live,
          'aria-relevant': 'additions text',
          className: 'focus-visible:ring-inset focus-visible:ring-offset-0',
          onScroll: scroll.onScroll,
          ref: scroll.viewportRef,
          role: 'log',
        }}
      >
        {children}
      </ScrollArea>
      {scroll.showJump && !inactive && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center">
          <ChatJumpToLatestButton onClick={scroll.scrollToLatest}>
            {jumpLabel}
          </ChatJumpToLatestButton>
        </div>
      )}
      {overlay}
    </div>
  )
}
