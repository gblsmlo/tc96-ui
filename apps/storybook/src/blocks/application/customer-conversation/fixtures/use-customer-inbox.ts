import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import type { CustomerConversation1Props } from '@tc96/blocks/application/customer-conversation/customer-conversation-1'
import { useState } from 'react'
import {
  type InboxChange,
  type InboxContactChange,
  type InboxList,
  type InboxThread,
  inboxPath,
} from './customer-conversation-api.ts'
import {
  agents,
  now,
  tags,
  teams,
  viewer,
} from './customer-conversation-data.ts'

const ask = async <T>(
  input: string,
  method = 'GET',
  body?: unknown,
): Promise<T> => {
  const response = await fetch(input, {
    body: body === undefined ? undefined : JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
    method,
  })
  if (!response.ok) throw new Error(`${input}: ${response.status}`)
  return response.json()
}

type InboxProps = Omit<CustomerConversation1Props, 'labels'>

/** The inbox over its endpoints: each change shows before the answer, and the answer is what stays. */
export function useCustomerInbox<P extends InboxProps>(
  args: P,
  firstId: string,
) {
  const client = useQueryClient()
  const [activeId, setActiveId] = useState<string | undefined>(firstId)
  const [filterValues, setFilterValues] = useState(args.filterValues ?? {})
  const [sort, setSort] = useState(args.sortValue ?? 'newest')
  const [view, setView] = useState(args.view)

  const query = new URLSearchParams([
    ['view', view],
    ['sort', sort],
    ...Object.entries(filterValues).flatMap(([id, values]) =>
      values.map((value) => [id, value]),
    ),
  ]).toString()
  const list = useQuery({
    placeholderData: keepPreviousData,
    queryFn: () => ask<InboxList>(`${inboxPath}?${query}`),
    queryKey: ['inbox-list', query],
    refetchOnWindowFocus: false,
  })
  const refreshList = () =>
    client.invalidateQueries({ queryKey: ['inbox-list'] })

  const threadKey = (id: string | undefined) => ['inbox-thread', id]
  const thread = useQuery({
    enabled: activeId !== undefined,
    queryFn: async () => {
      const loaded = await ask<InboxThread>(`${inboxPath}/${activeId}`)
      void refreshList()
      return loaded
    },
    queryKey: threadKey(activeId),
    refetchOnWindowFocus: false,
  })
  const save = async (
    shown: Partial<InboxThread>,
    method: string,
    resource: string,
    body: unknown,
  ) => {
    if (!activeId || !thread.data) return
    client.setQueryData(threadKey(activeId), { ...thread.data, ...shown })
    client.setQueryData(
      threadKey(activeId),
      await ask<InboxThread>(
        `${inboxPath}/${activeId}${resource}`,
        method,
        body,
      ),
    )
    await refreshList()
  }

  const open = (id: string) => {
    args.onConversationSelect(id)
    setActiveId(id)
  }
  const conversation =
    thread.data?.conversation ??
    list.data?.conversations.find(({ id }) => id === activeId)

  return {
    ...args,
    conversation,
    conversations: list.data?.conversations ?? [],
    conversationsError: args.conversationsError || list.isError,
    conversationsPending: args.conversationsPending || list.isPending,
    details: thread.data?.details,
    detailsGroups: {
      conversation: { options: { owner: agents, tags, team: teams } },
      history: { onItemOpen: open },
    },
    error: args.error || thread.isError,
    filterValues,
    messages: thread.data?.messages,
    moreActions: args.moreActions?.map((action) =>
      action.id === 'assign'
        ? {
            ...action,
            disabled: thread.data?.details.conversation?.owner === viewer.value,
          }
        : action,
    ),
    onClosedChange: (closed) => {
      args.onClosedChange?.(closed)
      if (!thread.data) return
      void save(
        { conversation: { ...thread.data.conversation, closed } },
        'PATCH',
        '',
        { closed } satisfies InboxChange,
      )
    },
    onConversationSelect: open,
    onConversationsRetry: () => {
      args.onConversationsRetry?.()
      void list.refetch()
    },
    onDetailsChange: (details, changed) => {
      args.onDetailsChange?.(details, changed)
      const { field, group } = changed
      if (group === 'contact')
        void save({ details }, 'PATCH', '/contact', {
          [field]: details.contact?.[field as keyof InboxContactChange],
        })
      if (group === 'conversation')
        void save({ details }, 'PATCH', '', {
          [field]:
            details.conversation?.[field as keyof typeof details.conversation],
        })
    },
    onFilterValuesChange: (values) => {
      args.onFilterValuesChange?.(values)
      setFilterValues(values)
    },
    onMoreAction: async (id) => {
      args.onMoreAction?.(id)
      if (id === 'assign')
        await save({}, 'PATCH', '', {
          owner: viewer.value,
        } satisfies InboxChange)
      if (id === 'unread') {
        await save({}, 'PATCH', '', { unreadCount: 1 } satisfies InboxChange)
        client.removeQueries({ queryKey: threadKey(activeId) })
        setActiveId(undefined)
      }
    },
    onRetry: () => {
      args.onRetry?.()
      void thread.refetch()
    },
    onSend: (text, mode) => {
      args.onSend(text, mode)
      if (!thread.data) return
      const message = {
        at: now.toISOString(),
        author: viewer.label,
        id: `sending-${thread.data.messages.length}`,
        text,
      }
      void save(
        {
          messages: [
            ...thread.data.messages,
            mode === 'note'
              ? { ...message, kind: 'note' }
              : { ...message, delivery: 'sending', kind: 'reply' },
          ],
        },
        'POST',
        '/messages',
        { mode, text },
      )
    },
    onSortChange: (value) => {
      args.onSortChange?.(value)
      setSort(value)
    },
    onViewChange: (next) => {
      args.onViewChange(next)
      setView(next)
    },
    pending: args.pending || (activeId !== undefined && thread.isPending),
    sortValue: sort,
    view,
    viewCounts: list.data?.counts,
  } satisfies InboxProps
}
