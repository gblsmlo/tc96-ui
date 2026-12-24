import { describe, expect, test } from 'bun:test'
import messenger from '@thesvg/icons/messenger'
import { JSDOM } from 'jsdom'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import type { ChatsPanelItemProps, ChatsPanelProps } from '../../core'
import { ChatsPanelItem } from '../chats-panel-item/chats-panel-item'
import { ChatsPanelList } from '../chats-panel-list/chats-panel-list'
import { ChatsPanelSkeleton } from '../chats-panel-skeleton/chats-panel-skeleton'
import { ChatsPanel } from './chats-panel'

const draw = (element: ReactElement) =>
  new JSDOM(renderToString(element)).window.document.body

const slot = (body: Element, name: string) =>
  body.querySelector(`[data-slot="${name}"]`)

const panel = (props?: Partial<ChatsPanelProps>) =>
  draw(
    <ChatsPanel title="Chat" {...props}>
      <ChatsPanelList>
        <ChatsPanelItem avatar={null} name="Marina Costa" />
      </ChatsPanelList>
    </ChatsPanel>,
  )

const item = (props?: Partial<ChatsPanelItemProps>) =>
  draw(
    <ul>
      <ChatsPanelItem avatar={null} name="Marina Costa" {...props} />
    </ul>,
  )

const spokenIn = (body: Element) => {
  const trigger = slot(body, 'chats-panel-item-trigger')?.cloneNode(
    true,
  ) as Element
  for (const hidden of trigger.querySelectorAll('[aria-hidden="true"]'))
    hidden.remove()
  return [...trigger.querySelectorAll('span')]
    .filter((part) => part.children.length === 0)
    .map((part) => part.textContent)
}

describe('ChatsPanel', () => {
  test('the title names the section and the list', () => {
    const body = panel()
    const titleId = body.querySelector('h2')?.id ?? ''

    expect(titleId).not.toBe('')
    expect(body.querySelector('section')?.getAttribute('aria-labelledby')).toBe(
      titleId,
    )
    expect(body.querySelector('ul')?.getAttribute('aria-labelledby')).toBe(
      titleId,
    )
  })

  test('the card holds nothing in plain, everything in card and the body in inset', () => {
    expect(slot(panel(), 'card')).toBeNull()

    const card = slot(panel({ variant: 'card' }), 'card')
    expect(card && slot(card, 'chats-panel-header')).not.toBeNull()
    expect(card && slot(card, 'chats-panel-body')).not.toBeNull()

    const inset = slot(panel({ variant: 'inset' }), 'card')
    expect(inset && slot(inset, 'chats-panel-header')).toBeNull()
    expect(inset && slot(inset, 'chats-panel-body')).not.toBeNull()
  })

  test('draws the actions beside the title, only when it has them', () => {
    expect(slot(panel(), 'chats-panel-actions')).toBeNull()

    const body = panel({ actions: 'Sort' })
    expect(slot(body, 'chats-panel-actions')?.textContent).toBe('Sort')
    expect(body.querySelector('h2')?.textContent).toBe('Chat')
  })
})

describe('ChatsPanelItem', () => {
  test('is a button that speaks the name, the channel with the unread count, the time and the preview', () => {
    const body = item({
      channel: messenger,
      preview: 'Can you send it?',
      time: '00:29',
      unreadCount: 2,
      unreadLabel: '2 unread',
    })

    expect(body.querySelector('button')?.getAttribute('type')).toBe('button')
    expect(spokenIn(body)).toEqual([
      'Marina Costa',
      'Messenger, 2 unread',
      '00:29',
      'Can you send it?',
    ])
    expect(slot(body, 'chats-panel-item')?.getAttribute('data-unread')).toBe(
      'true',
    )
  })

  test('hides the avatar, its count and the channel mark, an image of the brand', () => {
    const body = item({ channel: messenger, unreadCount: 2 })
    const avatar = slot(body, 'chats-panel-item-avatar')
    const mark = avatar?.querySelector('img')

    expect(avatar?.getAttribute('aria-hidden')).toBe('true')
    expect(avatar?.textContent).toBe('2')
    expect(mark?.getAttribute('alt')).toBe('')
    expect(mark?.getAttribute('src')).toBe(
      `data:image/svg+xml;charset=utf-8,${encodeURIComponent(messenger.svg)}`,
    )
  })

  test('channelLabel replaces the name of the brand', () => {
    expect(
      spokenIn(item({ channel: messenger, channelLabel: 'Facebook' })),
    ).toEqual(['Marina Costa', 'Facebook'])
  })

  test('with nothing unread it drops the badge and the label', () => {
    const body = item({ unreadCount: 0, unreadLabel: '0 unread' })

    expect(slot(body, 'chats-panel-item')?.hasAttribute('data-unread')).toBe(
      false,
    )
    expect(slot(body, 'badge')).toBeNull()
    expect(spokenIn(body)).toEqual(['Marina Costa'])
  })

  test('selected is the current item, also as a link', () => {
    const link = item({
      render: (props) => <a {...props} href="#marina" />,
      selected: true,
    }).querySelector('a')

    expect(link?.getAttribute('aria-current')).toBe('true')
    expect(link?.hasAttribute('type')).toBe(false)
    expect(item().querySelector('button')?.hasAttribute('aria-current')).toBe(
      false,
    )
  })
})

describe('ChatsPanelSkeleton', () => {
  const rowsOf = (count?: number) =>
    draw(<ChatsPanelSkeleton count={count} label="Loading" />)

  test('is a busy status named by its label, with hidden rows', () => {
    const body = rowsOf()
    const status = body.querySelector('output')

    expect(status?.getAttribute('aria-busy')).toBe('true')
    expect(status?.getAttribute('aria-label')).toBe('Loading')
    expect(
      body.querySelectorAll(
        '[data-slot="chats-panel-item-skeleton"][aria-hidden="true"]',
      ),
    ).toHaveLength(6)
  })

  test('draws as many rows as the count, none when it is negative', () => {
    const rows = (count: number) =>
      rowsOf(count).querySelectorAll('[data-slot="chats-panel-item-skeleton"]')
        .length

    expect(rows(2)).toBe(2)
    expect(rows(-1)).toBe(0)
  })

  test('varies the width of the bars from row to row', () => {
    const widths = [
      ...rowsOf().querySelectorAll('[data-slot="chats-panel-item-skeleton"]'),
    ].map((row) =>
      [...row.querySelectorAll('[data-width]')].map((bar) =>
        bar.getAttribute('data-width'),
      ),
    )

    expect(widths).toEqual([
      ['md', 'xl'],
      ['lg', 'lg'],
      ['sm', 'xl'],
      ['md', 'md'],
      ['md', 'xl'],
      ['lg', 'lg'],
    ])
  })
})
