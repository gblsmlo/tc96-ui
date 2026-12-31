import { formatDate } from '@tc96/core/helpers/date'
import { vocabulary } from '@tc96/locales/pt-BR/vocabulary'
import type {
  RecordGroupFilterValues,
  RecordPreviewValue,
} from '@tc96/patterns'
import { useState } from 'react'
import {
  type detailsSchema,
  inboxContacts,
  type InboxConversation,
  inboxConversations,
  inboxDates,
  inboxEvents,
  type InboxMode,
  inboxNow,
  type InboxView,
  inboxViewer,
} from './fixtures/customer-conversation.ts'

type InboxDetails = RecordPreviewValue<typeof detailsSchema>

export type CustomerInbox = ReturnType<typeof useCustomerInbox>

const inView = {
  all: () => true,
  mine: ({ owner }: InboxConversation) => owner === inboxViewer.value,
  unassigned: ({ owner }: InboxConversation) => owner === null,
}

export function useCustomerInbox(firstId: string) {
  const [contacts, setContacts] = useState(inboxContacts)
  const [conversations, setConversations] = useState(inboxConversations)
  const [activeId, setActiveId] = useState<string | undefined>(firstId)
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({
    state: ['open'],
  })
  const [sort, setSort] = useState('newest')
  const [view, setView] = useState<InboxView>('all')

  const rows = conversations.map((conversation) => ({
    ...conversation,
    contact: contacts[conversation.contactId],
    lastMessage: conversation.messages.reduce((last, message) =>
      message.kind === 'event' ? last : message,
    ),
  }))
  const conversation = rows.find(({ id }) => id === activeId)

  const { channel: channels = [], state: states = [] } = filterValues
  const found = rows.filter(
    ({ channel, closed }) =>
      (channels.length === 0 || channels.includes(channel)) &&
      (states.length === 0 || states.includes(closed ? 'closed' : 'open')),
  )
  const direction = sort === 'oldest' ? 1 : -1

  const update = (id: string | undefined, next: Partial<InboxConversation>) =>
    setConversations(
      conversations.map((item) =>
        item.id === id ? { ...item, ...next } : item,
      ),
    )

  const written = conversations.flatMap(({ messages }) => messages).length
  const stamp = {
    at: new Date(inboxNow.getTime() + written * 1000).toISOString(),
    id: `written-${written}`,
  }

  const change = (
    next: Partial<InboxConversation>,
    event: keyof typeof inboxEvents,
  ) => {
    if (!conversation) return
    const text = inboxEvents[event]({ ...conversation, ...next })
    update(activeId, {
      ...next,
      messages: [
        ...conversation.messages,
        { ...stamp, kind: 'event', text: `${inboxViewer.label} ${text}` },
      ],
    })
  }

  const details: InboxDetails | undefined = conversation && {
    contact: {
      company: conversation.contact.company,
      email: conversation.contact.email,
      location: conversation.contact.location,
      phone: conversation.contact.phone,
    },
    conversation: {
      createdAt: conversation.createdAt,
      owner: conversation.owner,
      priority: conversation.priority,
      tags: conversation.tags,
      team: conversation.team,
    },
    history: rows
      .filter(
        ({ contactId, id }) =>
          contactId === conversation.contactId && id !== activeId,
      )
      .map(({ closed, createdAt, id, inbox }) => ({
        badge: closed
          ? { label: vocabulary.state.closed, status: 'success' }
          : { label: vocabulary.state.open, status: 'run' },
        id,
        text: formatDate(new Date(createdAt), 'dayNumeric', inboxDates),
        title: inbox,
      })),
  }

  return {
    assignToMe: () => change({ owner: inboxViewer.value }, 'owner'),
    changeDetails: (
      next: InboxDetails,
      { field, group }: { field: string; group: string },
    ) => {
      if (!conversation) return
      if (group === 'contact')
        setContacts({
          ...contacts,
          [conversation.contactId]: {
            ...conversation.contact,
            ...next.contact,
          },
        })
      if (group === 'conversation' && next.conversation) {
        const { owner, priority, tags, team } = next.conversation
        change(
          { owner, priority, tags, team },
          field as keyof typeof inboxEvents,
        )
      }
    },
    conversation,
    conversations: found
      .filter(inView[view])
      .sort(
        (a, b) => direction * a.lastMessage.at.localeCompare(b.lastMessage.at),
      ),
    details,
    filterValues,
    markAsUnread: () => {
      update(activeId, { unreadCount: 1 })
      setActiveId(undefined)
    },
    open: (id: string) => {
      update(id, { unreadCount: 0 })
      setActiveId(id)
    },
    send: (text: string, mode: InboxMode) => {
      if (!conversation) return
      const message = { ...stamp, author: inboxViewer.label, text }
      update(activeId, {
        messages: [
          ...conversation.messages,
          mode === 'note'
            ? { ...message, kind: 'note' }
            : { ...message, delivery: 'sent', kind: 'reply' },
        ],
      })
    },
    setClosed: (closed: boolean) => change({ closed }, 'closed'),
    setFilterValues,
    setSort,
    setView,
    sort,
    view,
    viewCounts: {
      all: found.length,
      mine: found.filter(inView.mine).length,
      unassigned: found.filter(inView.unassigned).length,
    },
  }
}
