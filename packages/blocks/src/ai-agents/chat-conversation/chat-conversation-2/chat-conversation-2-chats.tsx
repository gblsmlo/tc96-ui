import {
  DotsThreeIcon,
  NotePencilIcon,
  PushPinIcon,
  PushPinSlashIcon,
} from '@phosphor-icons/react'
import { RecordGroup } from '@tc96/patterns/record-group/composition/record-group/record-group'
import { RecordGroupAction } from '@tc96/patterns/record-group/composition/record-group-action/record-group-action'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { RecordGroupItem } from '@tc96/patterns/record-group/composition/record-group-item/record-group-item'
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { Stack } from '@tc96/primitives/stack'
import type { ReactElement } from 'react'
import { ChatHistorySkeleton } from '../../shared/chat-history/chat-history-skeleton'
import { ChatLoadError } from '../../shared/chat-history/chat-load-error'
import { groupChats } from './group-chats'
import type {
  ChatConversation2Chat,
  ChatConversation2ChatsOptions,
  ChatConversation2GroupBy,
  ChatConversation2Labels,
} from './types'

const pinActionId = 'pin'

export interface ChatConversation2ChatsProps extends ChatConversation2ChatsOptions {
  /** Texts of the panel. */
  labels: ChatConversation2Labels
  /** Called when the person leaves the panel for a page or a conversation. */
  onLeave?: (() => void) | undefined
}

/** The side panel: the new conversation and the pages of the platform, then the pinned conversations and the others by the chosen grouping. */
export function ChatConversation2Chats(
  props: Readonly<ChatConversation2ChatsProps>,
): ReactElement {
  const {
    activeChatId,
    chatsError = false,
    chatsPending = false,
    groupBy = 'date',
    labels,
    links = [],
    onChatsRetry,
    onGroupByChange,
    onLeave,
    onNewChat,
    renderLink = renderAnchor,
  } = props

  return (
    <Stack aria-label={labels.chats} data-slot="ai-chat-chats" render={<nav />}>
      <RecordGroup>
        <RecordGroupItem
          active={activeChatId === undefined}
          leading={<NotePencilIcon aria-hidden="true" />}
          onClick={() => {
            onNewChat()
            onLeave?.()
          }}
          title={labels.newChat}
        />
        {links.map((link) => (
          <RecordGroupItem
            key={link.id}
            leading={link.icon}
            onClick={onLeave}
            render={renderLink(link.href)}
            title={link.label}
          />
        ))}
      </RecordGroup>
      {chatsPending ? (
        <ChatHistorySkeleton label={labels.chatsLoading} />
      ) : chatsError ? (
        <ChatLoadError
          labels={{ errorTitle: labels.chatsErrorTitle, retry: labels.retry }}
          onRetry={onChatsRetry}
        />
      ) : (
        groupChats(props).map((group) => (
          <RecordGroup
            actions={
              onGroupByChange ? (
                <GroupSettings
                  groupBy={groupBy}
                  labels={labels}
                  onGroupByChange={onGroupByChange}
                  title={group.title}
                />
              ) : undefined
            }
            actionsOnHover
            key={group.id}
            title={group.title}
          >
            <ul className="flex flex-col gap-1">
              {group.chats.map((chat) => (
                <li key={chat.id}>
                  <ChatRow chat={chat} {...props} />
                </li>
              ))}
            </ul>
          </RecordGroup>
        ))
      )}
    </Stack>
  )
}

function GroupSettings({
  groupBy,
  labels,
  onGroupByChange,
  title,
}: Readonly<{
  groupBy: ChatConversation2GroupBy
  labels: ChatConversation2Labels
  onGroupByChange: (groupBy: ChatConversation2GroupBy) => void
  title: string
}>): ReactElement {
  return (
    <Menu>
      <MenuTrigger
        render={
          <RecordGroupAction
            icon={DotsThreeIcon}
            label={labels.groupSettings(title)}
          />
        }
      />
      <MenuPopup align="end">
        <MenuGroup>
          <MenuGroupLabel>{labels.groupBy}</MenuGroupLabel>
          <MenuRadioGroup onValueChange={onGroupByChange} value={groupBy}>
            <MenuRadioItem closeOnClick value="folder">
              {labels.groupByFolder}
            </MenuRadioItem>
            <MenuRadioItem closeOnClick value="date">
              {labels.groupByDate}
            </MenuRadioItem>
            <MenuRadioItem closeOnClick value="status">
              {labels.groupByStatus}
            </MenuRadioItem>
            <MenuSeparator />
            <MenuRadioItem closeOnClick value="none">
              {labels.groupByNone}
            </MenuRadioItem>
          </MenuRadioGroup>
        </MenuGroup>
      </MenuPopup>
    </Menu>
  )
}

function ChatRow({
  activeChatId,
  chat,
  chatActions = [],
  labels,
  onChatAction,
  onLeave,
  onPinChange,
  renderLink = renderAnchor,
}: Readonly<
  ChatConversation2ChatsProps & { chat: ChatConversation2Chat }
>): ReactElement {
  return (
    <RecordGroupItem
      active={chat.id === activeChatId}
      onClick={onLeave}
      render={renderLink(chat.href)}
      title={chat.title}
      trailing={
        onPinChange || onChatAction ? (
          <RecordGroupActionMenu
            icon={DotsThreeIcon}
            items={[
              ...(onPinChange
                ? [
                    {
                      icon: chat.pinned ? PushPinSlashIcon : PushPinIcon,
                      id: pinActionId,
                      label: chat.pinned ? labels.unpin : labels.pin,
                    },
                  ]
                : []),
              ...(onChatAction ? chatActions : []),
            ]}
            label={labels.chatActions(chat.title)}
            onSelect={(actionId) =>
              actionId === pinActionId
                ? onPinChange?.(chat.id, !chat.pinned)
                : onChatAction?.(actionId, chat.id)
            }
          />
        ) : undefined
      }
      trailingOnHover
    />
  )
}
