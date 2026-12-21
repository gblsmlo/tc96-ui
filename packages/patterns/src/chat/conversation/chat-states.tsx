'use client'

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@tc96/primitives/empty'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { Children } from 'react'
import {
  ChatMessageAvatar,
  ChatMessageContent,
  ChatMessageHeader,
  ChatMessageLayout,
} from './chat-message-layout'

export type ChatEmptyStateProps = {
  /** Heading of the empty state. */
  title: ReactNode
  /** Supporting text under the title. */
  description: ReactNode
  /** Icon shown in a framed media slot above the title. */
  icon: ReactNode
  /** Actions or extra content under the description. The slot is not rendered when empty. */
  children?: ReactNode
}

/** What a conversation shows when it has no messages, announced as a status. */
export function ChatEmptyState({
  title,
  description,
  icon,
  children,
}: ChatEmptyStateProps): ReactElement {
  return (
    <Empty role="status" className="min-h-64 gap-4 py-10 md:py-10">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="mb-2 bg-popover">
          {icon}
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {Children.toArray(children).length > 0 && (
        <EmptyContent>{children}</EmptyContent>
      )}
    </Empty>
  )
}

const LOADING_ROWS = [
  { id: 'first', side: 'incoming' },
  { id: 'second', side: 'outgoing' },
  { id: 'third', side: 'incoming' },
  { id: 'fourth', side: 'outgoing' },
] as const

/** Four skeleton messages, alternating incoming and outgoing, shown while a conversation loads. Announced as a status with `label`. */
export function ChatLoadingState({
  label,
  children,
}: {
  /** Text read by assistive technology while loading; the skeleton rows are hidden from it. */
  label: string
  /** Extra content rendered after the skeleton rows. */
  children?: ReactNode
}): ReactElement {
  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- COSS Chat markup, kept as published; an <output> would change the element consumers style and query
    <div role="status" className="flex flex-col gap-5 py-4">
      <span className="sr-only">{label}</span>
      {LOADING_ROWS.map(({ side, id }) => (
        <ChatMessageLayout
          key={id}
          align={side === 'outgoing' ? 'end' : 'start'}
          aria-hidden="true"
        >
          {side === 'incoming' && (
            <>
              <ChatMessageHeader>
                <Skeleton className="h-3 w-20 motion-reduce:animate-none" />
              </ChatMessageHeader>
              <ChatMessageAvatar>
                <Skeleton className="size-7 rounded-full motion-reduce:animate-none" />
              </ChatMessageAvatar>
            </>
          )}
          <ChatMessageContent>
            <Skeleton
              className={cn(
                'h-11 w-56 max-w-[83%] rounded-2xl motion-reduce:animate-none',
                side === 'incoming' ? 'rounded-ss-md' : 'rounded-se-md',
              )}
            />
            <Skeleton className="mx-1 h-2 w-9 motion-reduce:animate-none" />
          </ChatMessageContent>
        </ChatMessageLayout>
      ))}
      {children}
    </div>
  )
}

/** A full-width bar with a title, a description and an optional action, for a state of the conversation such as being offline. Announced as a status. */
export function ChatStatusBar({
  title,
  description,
  action,
}: {
  /** Bold first line of the bar. */
  title: ReactNode
  /** Muted second line of the bar. */
  description: ReactNode
  /** Content at the end of the bar, such as a button. */
  action?: ReactNode
}): ReactElement {
  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- COSS Chat markup, kept as published; an <output> would change the element consumers style and query
    <div
      role="status"
      className="flex shrink-0 items-center justify-between gap-3 border-border/60 border-y bg-muted/72 px-5 py-2.5"
    >
      <div className="text-xs">
        <p className="m-0 font-medium">{title}</p>
        <p className="m-0 mt-1 text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  )
}
