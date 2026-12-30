import type { StoryContext } from '@storybook/react-vite'
import type {
  CustomerConversation1Conversation,
  CustomerConversation1Message,
  CustomerConversation1Mode,
  CustomerConversation1Schema,
  CustomerConversation1View,
} from '@tc96/blocks/application/customer-conversation/customer-conversation-1'
import { formatDate } from '@tc96/core/helpers/date'
import type { RecordPreviewValue } from '@tc96/patterns/record-preview/core'
import { vocabulary as ptBRVocabularyLabels } from '@tc96/locales/pt-BR/vocabulary'
import { type PriorityLevel } from '@tc96/primitives/lib/vocabulary'
import { delay, http, HttpResponse } from 'msw'
import { waitFor } from 'storybook/test'
import {
  agents,
  contacts as seedContacts,
  conversations as seedConversations,
  type InboxContact,
  type InboxConversation,
  now,
  teams,
  viewer,
} from './customer-conversation-data.ts'

export type InboxDetails = RecordPreviewValue<CustomerConversation1Schema>

type InboxPriority = NonNullable<InboxDetails['conversation']>['priority']

/** What the mocked server answers for the list: one page of rows and the size of each view. */
export interface InboxList {
  readonly conversations: readonly CustomerConversation1Conversation[]
  readonly counts: Readonly<Record<CustomerConversation1View, number>>
}

/** What the mocked server answers for one conversation. */
export interface InboxThread {
  readonly conversation: CustomerConversation1Conversation
  readonly details: InboxDetails
  readonly messages: readonly CustomerConversation1Message[]
}

export type InboxChange = Partial<
  Pick<
    InboxConversation,
    'closed' | 'owner' | 'priority' | 'tags' | 'team' | 'unreadCount'
  >
>

export type InboxContactChange = Partial<
  Pick<InboxContact, 'company' | 'email' | 'location' | 'phone'>
>

export const inboxPath = '/api/inbox/conversations'

const latency = 400

const labelOf = (
  options: readonly { label: string; value: string }[],
  value: string | null,
) => options.find((option) => option.value === value)?.label

/** The sentences the timeline gets for a change of the conversation. */
function eventsOf(change: InboxChange): string[] {
  const { closed, owner, priority, tags, team } = change
  const events: string[] = []
  if (closed !== undefined)
    events.push(closed ? 'resolveu a conversa' : 'reabriu a conversa')
  if (owner !== undefined)
    events.push(
      owner
        ? `atribuiu a conversa para ${labelOf(agents, owner)}`
        : 'deixou a conversa sem agente',
    )
  if (team !== undefined)
    events.push(
      team
        ? `mandou a conversa para ${labelOf(teams, team)}`
        : 'tirou a conversa da equipe',
    )
  if (priority !== undefined)
    events.push(
      `mudou a prioridade para ${ptBRVocabularyLabels.priority[(priority ?? 'none') as PriorityLevel]}`,
    )
  if (tags !== undefined)
    events.push(
      tags.length > 0
        ? `mudou as tags para ${tags.join(', ')}`
        : 'tirou as tags',
    )
  return events.map((event) => `${viewer.label} ${event}`)
}

/** The endpoints of the inbox, in memory: a reload starts over from the fixtures. */
function customerConversationHandlers() {
  let contacts = seedContacts
  let conversations = seedConversations
  let written = 0

  const stamp = () => {
    written += 1
    return {
      at: new Date(now.getTime() + written * 1000).toISOString(),
      id: `written-${written}`,
    }
  }
  const update = (id: unknown, next: Partial<InboxConversation>) => {
    conversations = conversations.map((item) =>
      item.id === id ? { ...item, ...next } : item,
    )
  }
  const contactOf = ({ contactId }: InboxConversation) =>
    contacts.find(({ id }) => id === contactId) as InboxContact

  const rowOf = (
    item: InboxConversation,
  ): CustomerConversation1Conversation => {
    const { imageUrl, name } = contactOf(item)
    const last = item.messages.filter(({ kind }) => kind !== 'event').at(-1)
    return {
      channel: item.channel,
      closed: item.closed,
      contact: { imageUrl, name },
      id: item.id,
      inbox: item.inbox,
      lastMessage: {
        at: last?.at ?? item.createdAt,
        kind: last && last.kind !== 'event' ? last.kind : 'customer',
        text: last?.text ?? '',
      },
      tags: item.tags,
      unreadCount: item.unreadCount,
    }
  }

  const threadOf = (id: unknown): InboxThread | undefined => {
    const item = conversations.find((entry) => entry.id === id)
    if (!item) return undefined
    const { company, email, location, phone } = contactOf(item)
    const { createdAt, owner, priority, tags, team } = item
    return {
      conversation: rowOf(item),
      details: {
        contact: { company, email, location, phone },
        conversation: {
          createdAt,
          owner,
          priority: priority as InboxPriority,
          tags,
          team,
        },
        history: conversations
          .filter((other) => other.contactId === item.contactId)
          .filter((other) => other.id !== item.id)
          .map((other) => ({
            badge: other.closed
              ? {
                  label: ptBRVocabularyLabels.state.closed,
                  status: 'success' as const,
                }
              : {
                  label: ptBRVocabularyLabels.state.open,
                  status: 'run' as const,
                },
            id: other.id,
            text: formatDate(new Date(other.createdAt), 'dayNumeric', {
              locale: 'pt-BR',
              timeZone: 'America/Sao_Paulo',
            }),
            title: other.inbox,
          })),
      },
      messages: item.messages,
    }
  }

  const answer = async (id: unknown) => {
    await delay(latency)
    const thread = threadOf(id)
    return thread
      ? HttpResponse.json(thread)
      : new HttpResponse(null, { status: 404 })
  }

  const inView = {
    all: () => true,
    mine: ({ owner }: InboxConversation) => owner === viewer.value,
    unassigned: ({ owner }: InboxConversation) => owner === null,
  }

  return [
    http.get(inboxPath, async ({ request }) => {
      const query = new URL(request.url).searchParams
      const channels = query.getAll('channel')
      const states = query.getAll('state')
      const direction = query.get('sort') === 'oldest' ? 1 : -1
      const view = query.get('view') as CustomerConversation1View
      const found = conversations.filter(
        ({ channel, closed }) =>
          (channels.length === 0 || channels.includes(channel)) &&
          (states.length === 0 || states.includes(closed ? 'closed' : 'open')),
      )
      await delay(latency)
      return HttpResponse.json({
        conversations: found
          .filter(inView[view])
          .map(rowOf)
          .sort(
            (a, b) =>
              direction * a.lastMessage.at.localeCompare(b.lastMessage.at),
          ),
        counts: {
          all: found.length,
          mine: found.filter(inView.mine).length,
          unassigned: found.filter(inView.unassigned).length,
        },
      } satisfies InboxList)
    }),
    http.get(`${inboxPath}/:id`, ({ params }) => {
      update(params.id, { unreadCount: 0 })
      return answer(params.id)
    }),
    http.patch(`${inboxPath}/:id`, async ({ params, request }) => {
      const change = (await request.json()) as InboxChange
      const messages =
        conversations.find(({ id }) => id === params.id)?.messages ?? []
      update(params.id, {
        ...change,
        messages: [
          ...messages,
          ...eventsOf(change).map((text) => ({
            ...stamp(),
            kind: 'event' as const,
            text,
          })),
        ],
      })
      return answer(params.id)
    }),
    http.patch(`${inboxPath}/:id/contact`, async ({ params, request }) => {
      const change = (await request.json()) as InboxContactChange
      const contactId = conversations.find(
        ({ id }) => id === params.id,
      )?.contactId
      contacts = contacts.map((contact) =>
        contact.id === contactId ? { ...contact, ...change } : contact,
      )
      return answer(params.id)
    }),
    http.post(`${inboxPath}/:id/messages`, async ({ params, request }) => {
      const { mode, text } = (await request.json()) as {
        mode: CustomerConversation1Mode
        text: string
      }
      const messages =
        conversations.find(({ id }) => id === params.id)?.messages ?? []
      const author = viewer.label
      update(params.id, {
        messages: [
          ...messages,
          mode === 'note'
            ? { ...stamp(), author, kind: 'note', text }
            : { ...stamp(), author, delivery: 'sent', kind: 'reply', text },
        ],
      })
      return answer(params.id)
    }),
  ]
}

/** A story whose inbox comes from the mocked server. */
export const customerConversationStory = {
  // axe runs after this hook: without the wait it reads the skeletons, not the conversation.
  afterEach: ({ canvasElement }: Pick<StoryContext, 'canvasElement'>) =>
    waitFor(() => {
      if (canvasElement.querySelector('[aria-busy="true"]'))
        throw new Error('The inbox is still loading')
    }),
  beforeEach: ({ msw }: Pick<StoryContext, 'msw'>) => {
    msw.use(...customerConversationHandlers())
  },
  tags: ['msw'],
}
