import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { ChatCircleIcon, DotsThreeIcon } from '@phosphor-icons/react'
import { formatDate, parseIsoDate } from '@tc96/core/helpers/date'
import { RecordGroupActionMenu } from '@tc96/patterns/records/record-group/composition/record-group-action-menu/record-group-action-menu'
import { RecordGroupItem } from '@tc96/patterns/records/record-group/composition/record-group-item/record-group-item'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import type { ReactElement } from 'react'
import { ChatHistorySkeleton } from '../../shared/chat-history/chat-history-skeleton'
import { ChatLoadError } from '../../shared/chat-history/chat-load-error'
import { ChatRecentList } from './chat-recent-list'
import type { ChatHistoryLabels, ChatHistoryOptions } from './types'

export interface ChatHistoryProps extends ChatHistoryOptions {
  /** Texts of the history. */
  labels: ChatHistoryLabels
  /** Heading of the list. */
  title: string
}

/** The conversations to go back to: each row opens one, with the day it was created and its menu at the end. The first five show; the button under them opens the others in a scroll area. Renders nothing without a conversation. */
export function ChatHistory({
  conversationActions = [],
  conversations,
  error = false,
  labels,
  locale: localeProp,
  onConversationAction,
  onRetry,
  pending = false,
  renderLink = renderAnchor,
  timeZone,
  title,
}: Readonly<ChatHistoryProps>): ReactElement | null {
  const locale = useLocaleTag(localeProp)
  if (pending) return <ChatHistorySkeleton label={labels.loading} />
  if (error) return <ChatLoadError labels={labels} onRetry={onRetry} />
  if (conversations.length === 0) return null

  const dateOptions = {
    ...(locale ? { locale } : {}),
    ...(timeZone ? { timeZone } : {}),
  }

  return (
    <ChatRecentList
      items={conversations}
      labels={labels}
      renderItem={(conversation) => {
        const createdAt = parseIsoDate(conversation.createdAt)
        return (
          <RecordGroupItem
            leading={<ChatCircleIcon aria-hidden="true" />}
            meta={
              createdAt ? (
                <time
                  className="tabular-nums"
                  dateTime={conversation.createdAt}
                >
                  {formatDate(createdAt, 'day', dateOptions)}
                </time>
              ) : undefined
            }
            render={renderLink(conversation.href)}
            title={conversation.title}
            trailing={
              conversationActions.length > 0 && onConversationAction ? (
                <RecordGroupActionMenu
                  icon={DotsThreeIcon}
                  items={conversationActions}
                  label={labels.conversationActions(conversation.title)}
                  onSelect={(actionId) =>
                    onConversationAction(actionId, conversation.id)
                  }
                />
              ) : undefined
            }
          />
        )
      }}
      title={title}
    />
  )
}
