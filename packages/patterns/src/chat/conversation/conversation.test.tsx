import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import { ChatCollapsibleMessage } from './chat-collapsible-message'
import {
  ChatConversation,
  type ChatConversationProps,
} from './chat-conversation'
import {
  ChatDeliveryIndicator,
  type ChatDeliveryIndicatorProps,
} from './chat-delivery-indicator'
import { ChatMemberSection } from './chat-members'
import { ChatMessage, type ChatMessageProps } from './chat-message'
import { ChatMessageInfo } from './chat-message-info'
import { ChatMessageText } from './chat-message-text'
import { ChatReplyReference } from './chat-reply-reference'
import { ChatEmptyState, ChatLoadingState, ChatStatusBar } from './chat-states'
import { ChatTypingIndicator } from './chat-typing-indicator'
import { useChatScroll } from './hooks/use-chat-scroll'

const draw = (element: ReactElement) =>
  new JSDOM(renderToString(element)).window.document.body

const slot = (body: Element, name: string) =>
  body.querySelector(`[data-slot="${name}"]`)

const message = (props?: Partial<ChatMessageProps>) =>
  draw(
    <ChatMessage author="Casey" avatar="C" side="incoming" {...props}>
      Hello
    </ChatMessage>,
  )

const Conversation = (props: Partial<ChatConversationProps>) => (
  <ChatConversation
    jumpLabel="Jump to latest"
    label="Team"
    scroll={useChatScroll({ itemCount: 1 })}
    {...props}
  />
)

describe('ChatConversation', () => {
  test('is a named log that can stop announcing', () => {
    const log = draw(
      <Conversation live="off">Hello</Conversation>,
    ).querySelector('[role="log"]')

    expect(log?.getAttribute('aria-label')).toBe('Team')
    expect(log?.getAttribute('aria-live')).toBe('off')
  })

  test('inactive makes the messages inert and leaves the overlay in use', () => {
    const body = draw(
      <Conversation inactive overlay={<button type="button">Cancel</button>}>
        Hello
      </Conversation>,
    )

    expect(
      body.querySelector('[role="log"]')?.closest('[inert]'),
    ).not.toBeNull()
    expect(body.querySelector('button')?.closest('[inert]')).toBeNull()
  })
})

describe('ChatMessage', () => {
  test('incoming names the author, outgoing does not', () => {
    const incoming = message()
    expect(slot(incoming, 'chat-message')?.getAttribute('data-align')).toBe(
      'start',
    )
    expect(slot(incoming, 'chat-message-header')?.textContent).toBe('Casey')

    const outgoing = message({ side: 'outgoing' })
    expect(slot(outgoing, 'chat-message')?.getAttribute('data-align')).toBe(
      'end',
    )
    expect(slot(outgoing, 'chat-message-header')).toBeNull()
    expect(slot(outgoing, 'chat-message-avatar')).toBeNull()
  })

  test('grouped drops the author and keeps the column of the avatar', () => {
    const body = message({ grouped: true })

    expect(slot(body, 'chat-message-header')).toBeNull()
    expect(slot(body, 'chat-message-avatar')?.textContent).toBe('')
    expect(
      slot(body, 'chat-message-bubble')?.hasAttribute('data-grouped'),
    ).toBe(true)
  })

  test('without a bubble it draws the content alone, with no actions', () => {
    const body = message({ actions: 'Reply', bubble: false })

    expect(slot(body, 'chat-message-bubble')).toBeNull()
    expect(slot(body, 'chat-message-content')?.textContent).toBe('Hello')
  })

  test('marks only the mentions of known people', () => {
    const text = '@Jordan can you ask @someone?'
    const paragraph = draw(
      <ChatMessageText mentions={['Jordan']} text={text} />,
    ).querySelector('p')

    expect(paragraph?.textContent).toBe(text)
    expect(
      [...(paragraph?.querySelectorAll('span span') ?? [])].map(
        (mention) => mention.textContent,
      ),
    ).toEqual(['@Jordan'])
  })

  test('a quote that is gone cannot be followed', () => {
    const quote = draw(
      <ChatReplyReference author="Casey" disabled preview="Deleted." />,
    ).querySelector('button')

    expect(quote?.textContent).toBe('CaseyDeleted.')
    expect(quote?.hasAttribute('disabled')).toBe(true)
  })
})

describe('ChatCollapsibleMessage', () => {
  const collapsible = (text: string, defaultOpen?: boolean) =>
    draw(
      <ChatCollapsibleMessage
        defaultOpen={defaultOpen}
        showLessLabel="Show less"
        showMoreLabel="Show more"
        side="incoming"
        text={text}
      />,
    ).querySelector('button')

  test('a text that fits has no trigger', () => {
    expect(collapsible('Short.')).toBeNull()
  })

  test('a long text opens by default when asked', () => {
    const trigger = collapsible('word '.repeat(200), true)

    expect(trigger?.textContent).toBe('Show less')
    expect(trigger?.getAttribute('aria-expanded')).toBe('true')
  })
})

describe('ChatDeliveryIndicator', () => {
  const statuses: ChatDeliveryIndicatorProps['status'][] = [
    'sending',
    'sent',
    'delivered',
    'read',
    'failed',
  ]

  test.each(statuses)('%s is an image named by the label', (status) => {
    const image = draw(
      <ChatDeliveryIndicator label="Label" status={status} />,
    ).querySelector('[role="img"]')

    expect(image?.getAttribute('aria-label')).toBe('Label')
    expect(image?.getAttribute('title')).toBe('Label')
  })
})

describe('the states of a conversation', () => {
  test('the empty state is a status, with a place for actions only when it has them', () => {
    const empty = (children?: string) =>
      draw(
        <ChatEmptyState description="Join to read." icon="i" title="Launch">
          {children}
        </ChatEmptyState>,
      )

    expect(empty().querySelector('[role="status"]')?.textContent).toContain(
      'Launch',
    )
    expect(slot(empty(), 'empty-content')).toBeNull()
    expect(slot(empty('Join'), 'empty-content')?.textContent).toBe('Join')
  })

  test('the loading state speaks its label and hides the rows', () => {
    const status = draw(<ChatLoadingState label="Loading" />).querySelector(
      '[role="status"]',
    )

    expect(status?.textContent).toBe('Loading')
    expect(status?.querySelectorAll('[aria-hidden="true"]')).toHaveLength(4)
  })

  test('the status bar speaks its title, description and action', () => {
    const status = draw(
      <ChatStatusBar action="Retry" description="Waiting." title="Offline" />,
    ).querySelector('[role="status"]')

    expect(status?.textContent).toBe('OfflineWaiting.Retry')
  })

  test('the typing indicator exists only while someone types', () => {
    const typing = (visible: boolean) =>
      draw(
        <ChatTypingIndicator label="Casey is typing" visible={visible} />,
      ).querySelector('[role="status"]')

    expect(typing(true)?.textContent).toBe('Casey is typing')
    expect(typing(false)).toBeNull()
  })
})

describe('the people of a conversation', () => {
  const casey = { id: 'casey', name: 'Casey' }

  test('a section is named and lists its members, or is not drawn', () => {
    const section = (members: { id: string; name: string }[]) =>
      draw(
        <ChatMemberSection label="Members" members={members} />,
      ).querySelector('section')

    expect(section([casey])?.getAttribute('aria-label')).toBe('Members')
    expect(section([casey])?.querySelectorAll('li')).toHaveLength(1)
    expect(section([])).toBeNull()
  })

  test('the message info leaves out a group with no one', () => {
    const body = draw(
      <ChatMessageInfo
        groups={[
          { id: 'read', label: 'Read by', members: [] },
          { id: 'delivered', label: 'Delivered to', members: [casey] },
        ]}
        message="Hello"
        metadata="Today"
      />,
    )

    expect(
      [...body.querySelectorAll('section')].map((section) =>
        section.getAttribute('aria-label'),
      ),
    ).toEqual(['Delivered to'])
  })
})
