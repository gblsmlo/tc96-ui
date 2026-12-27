import {
  dayOffsetInTimeZone,
  parseIsoDate,
  resolveTimeZone,
} from '@tc96/core/helpers/date'
import type {
  ChatConversation2Chat,
  ChatConversation2ChatsOptions,
  ChatConversation2Group,
  ChatConversation2Labels,
} from './types'

export interface ChatGroup {
  chats: readonly ChatConversation2Chat[]
  id: string
  title: string
}

function byOption(
  chats: readonly ChatConversation2Chat[],
  options: readonly ChatConversation2Group[],
  key: 'folderId' | 'statusId',
  none: string,
): ChatGroup[] {
  const known = new Set(options.map((option) => option.id))
  return [
    ...options.map((option) => ({
      chats: chats.filter((chat) => chat[key] === option.id),
      id: option.id,
      title: option.label,
    })),
    {
      chats: chats.filter((chat) => !known.has(chat[key] ?? '')),
      id: 'none',
      title: none,
    },
  ]
}

/** The groups of the side panel: the pinned conversations, then the others by the chosen grouping. A group with no conversation is left out. */
export function groupChats({
  chats,
  folders = [],
  groupBy = 'date',
  labels,
  statuses = [],
  timeZone,
  today = new Date(),
}: Readonly<
  Pick<
    ChatConversation2ChatsOptions,
    'chats' | 'folders' | 'groupBy' | 'statuses' | 'timeZone' | 'today'
  > & { labels: ChatConversation2Labels }
>): ChatGroup[] {
  const zone = resolveTimeZone(timeZone)
  const others = chats.filter((chat) => !chat.pinned)
  const daysAgo = (chat: ChatConversation2Chat) => {
    const date = parseIsoDate(chat.updatedAt)
    return date
      ? dayOffsetInTimeZone(date, today, zone)
      : Number.POSITIVE_INFINITY
  }
  const groupings = {
    date: () => [
      {
        chats: others.filter((chat) => daysAgo(chat) <= 0),
        id: 'today',
        title: labels.today,
      },
      {
        chats: others.filter((chat) => daysAgo(chat) === 1),
        id: 'yesterday',
        title: labels.yesterday,
      },
      {
        chats: others.filter((chat) => daysAgo(chat) > 1),
        id: 'older',
        title: labels.older,
      },
    ],
    folder: () => byOption(others, folders, 'folderId', labels.noFolder),
    none: () => [{ chats: others, id: 'all', title: labels.chats }],
    status: () => byOption(others, statuses, 'statusId', labels.noStatus),
  }

  return [
    {
      chats: chats.filter((chat) => chat.pinned),
      id: 'pinned',
      title: labels.pinned,
    },
    ...groupings[groupBy]().map((group) => ({
      ...group,
      id: `${groupBy}-${group.id}`,
    })),
  ].filter((group) => group.chats.length > 0)
}
