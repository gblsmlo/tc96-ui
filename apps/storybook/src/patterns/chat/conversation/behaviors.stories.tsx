import { ChatCollapsibleMessage } from '@tc96/patterns/chat/conversation/chat-collapsible-message'
import { ChatConversation } from '@tc96/patterns/chat/conversation/chat-conversation'
import { ChatMessage } from '@tc96/patterns/chat/conversation/chat-message'
import { ChatMessageActionToolbar } from '@tc96/patterns/chat/conversation/chat-message-actions'
import { ChatReactionChip } from '@tc96/patterns/chat/conversation/chat-reaction-chip'
import { ChatReactionPicker } from '@tc96/patterns/chat/conversation/chat-reaction-picker'
import {
  ChatReplyPreview,
  type ChatReplyTarget,
} from '@tc96/patterns/chat/conversation/chat-reply-preview'
import { MenuItem } from '@tc96/primitives/menu'
import { AnimatePresence } from 'motion/react'
import { type RefObject, useRef, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  ConversationFrame,
  longText,
  MessageFrame,
  reactionOptions,
} from './conversation-fixtures'
import { Conversation, PersonAvatar } from './conversation-harness'

interface BehaviorArgs {
  onCancel: () => void
  onClick: () => void
  onOpenChange: (open: boolean) => void
  onReply: () => void
  onSelect: (emoji: string) => void
}

const meta = preview.type<{ args: BehaviorArgs }>().meta({
  args: {
    onCancel: fn(),
    onClick: fn(),
    onOpenChange: fn(),
    onReply: fn(),
    onSelect: fn(),
  },
  component: metaComponent<BehaviorArgs>(ChatConversation),
  decorators: [MessageFrame],
  tags: ['!autodocs'],
  title: 'Patterns/Chat/Conversation/Behaviors',
})

const ReplyingConversation = ({
  onCancel,
}: Readonly<Pick<BehaviorArgs, 'onCancel'>>) => {
  const [target, setTarget] = useState<ChatReplyTarget | null>(null)
  const source = useRef<HTMLDivElement>(null)
  const dismissalRef: RefObject<'cancel' | 'send'> = useRef('cancel')

  return (
    <Conversation
      inactive={target !== null}
      itemCount={1}
      overlay={
        <AnimatePresence>
          {target ? (
            <ChatReplyPreview
              author="Casey"
              avatar={<PersonAvatar name="Casey" />}
              cancelLabel="Cancel reply"
              dismissalRef={dismissalRef}
              onCancel={() => {
                onCancel()
                setTarget(null)
              }}
              replyLabel="Replying to Casey"
              side="incoming"
              target={target}
            >
              Can you review the copy?
            </ChatReplyPreview>
          ) : null}
        </AnimatePresence>
      }
    >
      <ChatMessage
        actions={
          <ChatMessageActionToolbar
            onReply={() => {
              if (!source.current) return
              setTarget({
                firstInGroup: true,
                source: source.current,
                width: source.current.offsetWidth,
              })
            }}
            replyLabel="Reply"
            replyTooltip="Reply"
            side="incoming"
            toolbarLabel="Message actions"
          />
        }
        author="Casey"
        avatar={<PersonAvatar name="Casey" />}
        bubbleProps={{ ref: source }}
        lifted={target !== null}
        side="incoming"
      >
        Can you review the copy?
      </ChatMessage>
    </Conversation>
  )
}

export const ShowMoreOpensTheWholeText = meta.story({
  render: ({ onOpenChange }) => (
    <ChatCollapsibleMessage
      onOpenChange={onOpenChange}
      showLessLabel="Show less"
      showMoreLabel="Show more"
      side="incoming"
      text={longText}
    />
  ),
  play: async ({ args, canvas }) => {
    const more = canvas.getByRole('button', { name: 'Show more' })
    await expect(more).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(more)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true)
    const less = canvas.getByRole('button', { name: 'Show less' })
    await expect(less).toHaveAttribute('aria-expanded', 'true')

    await userEvent.click(less)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false)
  },
})

export const PickingAReactionReportsItAndCloses = meta.story({
  render: ({ onSelect }) => (
    <ChatReactionPicker
      onSelect={onSelect}
      options={reactionOptions}
      popupLabel="Reactions"
      selectedEmojis={['🎉']}
      triggerLabel="Add reaction"
      triggerTooltip="React"
    />
  ),
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Add reaction' }))
    const thumbsUp = await screen.findByRole('button', { name: 'Thumbs up' })
    await expect(thumbsUp).toHaveAttribute('aria-pressed', 'false')
    await expect(screen.getByRole('button', { name: 'Party' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    await userEvent.click(thumbsUp)
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Reactions' })).toBeNull(),
    )
    await expect(args.onSelect).toHaveBeenCalledOnce()
    await expect(args.onSelect).toHaveBeenCalledWith('👍')
  },
})

export const PressingAReactionReportsIt = meta.story({
  render: ({ onClick }) => (
    <ChatReactionChip
      count={3}
      emoji="🎉"
      label="Party, 3"
      onClick={onClick}
      selected
    />
  ),
  play: async ({ args, canvas }) => {
    const chip = canvas.getByRole('button', { name: 'Party, 3' })
    await expect(chip).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(chip)
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const ToolbarRepliesAndOpensItsMenu = meta.story({
  render: ({ onReply }) => (
    <ChatMessage
      actions={
        <ChatMessageActionToolbar
          menuChildren={<MenuItem>Copy text</MenuItem>}
          moreLabel="More actions"
          moreTooltip="More"
          onReply={onReply}
          replyLabel="Reply"
          replyTooltip="Reply"
          side="incoming"
          toolbarLabel="Message actions"
        />
      }
      side="incoming"
    >
      The new onboarding flow ships on Friday.
    </ChatMessage>
  ),
  play: async ({ args, canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Reply' }))
    await expect(args.onReply).toHaveBeenCalledOnce()

    await userEvent.click(canvas.getByRole('button', { name: 'More actions' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Copy text' }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.queryByRole('menu')).toBeNull()
  },
})

export const CancellingAReplyReturnsToTheConversation = meta.story({
  decorators: [ConversationFrame],
  render: ({ onCancel }) => <ReplyingConversation onCancel={onCancel} />,
  play: async ({ args, canvas }) => {
    const log = canvas.getByRole('log', { name: 'Product launch' })
    await userEvent.click(canvas.getByRole('button', { name: 'Reply' }))
    await expect(await canvas.findByRole('status')).toHaveTextContent(
      'Replying to Casey',
    )
    await expect(log.closest('[inert]')).not.toBeNull()

    const [, close] = canvas.getAllByRole('button', { name: 'Cancel reply' })
    await userEvent.click(close as HTMLElement)
    await expect(args.onCancel).toHaveBeenCalledOnce()
    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: 'Cancel reply' })).toBeNull(),
    )
    await expect(log.closest('[inert]')).toBeNull()
  },
})

export const JumpReturnsToTheLatestMessage = meta.story({
  decorators: [ConversationFrame],
  render: () => (
    <Conversation itemCount={20}>
      {Array.from({ length: 20 }, (_, index) => (
        <ChatMessage key={index} side="incoming">
          {`Message ${index + 1}`}
        </ChatMessage>
      ))}
    </Conversation>
  ),
  play: async ({ canvas }) => {
    const log = canvas.getByRole('log', { name: 'Product launch' })
    const left = () => log.scrollHeight - log.scrollTop - log.clientHeight
    await waitFor(() => expect(left()).toBeLessThan(2))
    await expect(canvas.queryByRole('button', { name: /latest/ })).toBeNull()

    log.scrollTop = 0
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Jump to latest' }),
    )
    await waitFor(() => expect(left()).toBeLessThan(2))
    await waitFor(() =>
      expect(canvas.queryByRole('button', { name: /latest/ })).toBeNull(),
    )
    await expect(left()).toBeLessThan(2)
  },
})
