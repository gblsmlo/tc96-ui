import {
  ArrowBendUpLeftIcon,
  ChatsIcon,
  CloudWarningIcon,
  LockSimpleIcon,
} from '@phosphor-icons/react'
import { ChatsPanelItem } from '@tc96/patterns/chat/chats-panel/composition/chats-panel-item/chats-panel-item'
import { ChatsPanelList } from '@tc96/patterns/chat/chats-panel/composition/chats-panel-list/chats-panel-list'
import { ChatsPanelSkeleton } from '@tc96/patterns/chat/chats-panel/composition/chats-panel-skeleton/chats-panel-skeleton'
import { ChatEmptyState } from '@tc96/patterns/chat/conversation/chat-states'
import { RecordGroupFilter } from '@tc96/patterns/record-group/composition/record-group-filter/record-group-filter'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { TogglePrimitive } from '@tc96/primitives/toggle'
import { ToggleGroupPrimitive } from '@tc96/primitives/toggle-group'
import type { ReactElement } from 'react'
import type { ConversationChannel } from './channels'
import { ContactAvatar } from './contact-avatar'
import { type ConversationDates, rowTime } from './dates'
import type {
  ConversationSummary,
  ConversationLabels,
  ConversationInboxProps,
  ConversationView,
} from './types'

const views = [
  'mine',
  'unassigned',
  'all',
] as const satisfies readonly ConversationView[]

export type ConversationListProps = Pick<
  ConversationInboxProps,
  | 'conversations'
  | 'conversationsError'
  | 'conversationsPending'
  | 'filters'
  | 'filterValues'
  | 'onConversationSelect'
  | 'onConversationsRetry'
  | 'onFilterValuesChange'
  | 'onSortChange'
  | 'onViewChange'
  | 'sortOptions'
  | 'sortValue'
  | 'view'
  | 'viewCounts'
> & {
  activeId?: string
  channels: Readonly<Record<string, ConversationChannel>>
  dates: ConversationDates
  labels: ConversationLabels
}

/** The views with their counts and the filter of the list. */
function ConversationListControls({
  filters = [],
  filterValues,
  labels,
  onFilterValuesChange,
  onSortChange,
  onViewChange,
  sortOptions = [],
  sortValue,
  view,
  viewCounts,
}: Readonly<ConversationListProps>): ReactElement {
  return (
    <Stack align="center" direction="row" gap="2" wrap>
      <ToggleGroupPrimitive
        aria-label={labels.view}
        className="flex-1"
        onValueChange={(next) => {
          const [chosen] = next as ConversationView[]
          if (chosen) onViewChange(chosen)
        }}
        render={<SegmentedControl size="sm" />}
        value={[view]}
      >
        {views.map((id) => (
          <TogglePrimitive
            key={id}
            render={<SegmentedControlItem className="flex-auto" />}
            value={id}
          >
            {labels.views[id]}
            {viewCounts?.[id] === undefined ? null : (
              <Text
                className="tabular-nums"
                foreground="inherit"
                size="xs"
                weight="normal"
              >
                {viewCounts[id]}
              </Text>
            )}
          </TogglePrimitive>
        ))}
      </ToggleGroupPrimitive>
      {filters.length > 0 || sortOptions.length > 0 ? (
        <RecordGroupFilter
          clearLabel={labels.clearFilters}
          filterLabel={labels.filterBy}
          filters={filters}
          filterValues={filterValues}
          label={labels.filter}
          onFilterValuesChange={onFilterValuesChange}
          onSortChange={onSortChange}
          sortLabel={labels.sort}
          sortOptions={sortOptions}
          sortValue={sortValue}
        />
      ) : null}
    </Stack>
  )
}

function LastMessage({
  conversation,
  labels,
}: Readonly<{
  conversation: ConversationSummary
  labels: ConversationLabels
}>): ReactElement {
  const { kind, text } = conversation.lastMessage
  const [tag, ...others] = conversation.tags ?? []
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      {kind === 'reply' ? (
        <>
          <ArrowBendUpLeftIcon aria-hidden="true" className="shrink-0" />
          <span className="sr-only">{labels.sentByTeam}</span>
        </>
      ) : null}
      {kind === 'note' ? (
        <>
          <LockSimpleIcon aria-hidden="true" className="shrink-0" />
          <span className="sr-only">{labels.modes.note}:</span>
        </>
      ) : null}
      <span className="min-w-0 truncate">{text}</span>
      {tag ? (
        <Badge className="shrink-0" variant="outline">
          {tag}
        </Badge>
      ) : null}
      {others.length > 0 ? (
        <>
          <Badge aria-hidden="true" className="shrink-0" variant="outline">
            +{others.length}
          </Badge>
          <span className="sr-only">{labels.moreTags(others)}</span>
        </>
      ) : null}
    </span>
  )
}

/** The rows of the list, or its loading, error or empty state. */
function ConversationRows({
  activeId,
  channels,
  conversations,
  conversationsError = false,
  conversationsPending = false,
  dates,
  labels,
  onConversationSelect,
  onConversationsRetry,
}: Readonly<ConversationListProps>): ReactElement {
  if (conversationsPending)
    return <ChatsPanelSkeleton label={labels.listLoading} />

  if (conversationsError)
    return (
      <ChatEmptyState
        description={labels.errorDescription}
        icon={<CloudWarningIcon aria-hidden="true" />}
        title={labels.listErrorTitle}
      >
        {onConversationsRetry ? (
          <Button onClick={onConversationsRetry} variant="outline">
            {labels.retry}
          </Button>
        ) : null}
      </ChatEmptyState>
    )

  if (conversations.length === 0)
    return (
      <ChatEmptyState
        description={labels.listEmptyDescription}
        icon={<ChatsIcon aria-hidden="true" />}
        title={labels.listEmptyTitle}
      />
    )

  return (
    <ChatsPanelList aria-label={labels.title}>
      {conversations.map((conversation) => {
        const channel = channels[conversation.channel]
        const { at } = conversation.lastMessage
        const unreadCount = conversation.unreadCount ?? 0
        return (
          <ChatsPanelItem
            avatar={<ContactAvatar contact={conversation.contact} size="lg" />}
            channel={channel?.mark}
            channelLabel={channel?.label}
            key={conversation.id}
            name={
              <>
                {conversation.contact.name}{' '}
                <Text foreground="inherit" size="xs">
                  {conversation.inbox}
                </Text>
              </>
            }
            onClick={() => onConversationSelect(conversation.id)}
            preview={
              <LastMessage conversation={conversation} labels={labels} />
            }
            selected={conversation.id === activeId}
            time={<time dateTime={at}>{rowTime(at, dates)}</time>}
            unreadCount={unreadCount}
            unreadLabel={labels.unread(unreadCount)}
          />
        )
      })}
    </ChatsPanelList>
  )
}

/** The conversations with their views and filter, for a panel or a sheet. */
export function ConversationList(
  props: Readonly<ConversationListProps>,
): ReactElement {
  return (
    <>
      <ConversationListControls {...props} />
      <div className="-mx-2 pt-2">
        <ConversationRows {...props} />
      </div>
    </>
  )
}
