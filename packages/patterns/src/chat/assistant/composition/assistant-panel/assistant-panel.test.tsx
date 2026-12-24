import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import type { AssistantMessage } from '../../core'
import type { AssistantPanelProps } from '../../types'
import { AssistantComposer } from '../assistant-composer/assistant-composer'
import { AssistantPanel } from './assistant-panel'

const messages: AssistantMessage[] = [
  { id: 'question', role: 'user', text: 'Why did it fail?' },
  { id: 'answer', role: 'assistant', text: 'The provider timed out.' },
]

const failed: AssistantMessage[] = [
  { error: true, id: 'failed', role: 'assistant', text: 'No answer.' },
]

const suggestions = [
  { id: 'why', label: 'Why did it fail?' },
  { id: 'what', label: 'What was skipped?' },
]

const draw = (element: ReactElement) =>
  new JSDOM(renderToString(element)).window.document.body

const panel = (props?: Partial<AssistantPanelProps>) =>
  draw(
    <AssistantPanel
      greeting="Hello"
      messages={[]}
      onSend={() => undefined}
      {...props}
    />,
  )

const button = (body: Element, name: string) =>
  body.querySelector(`button[aria-label="${name}"]`)

const slot = (body: Element, name: string) =>
  body.querySelector(`[data-slot="${name}"]`)

const placeholderOf = (body: Element, name: string) =>
  body.querySelector(`[aria-label="${name}"]`)?.getAttribute('aria-placeholder')

const nameOf = (body: HTMLElement, section: Element | null) =>
  body.ownerDocument.getElementById(
    section?.getAttribute('aria-labelledby') ?? '',
  )?.textContent

describe('AssistantPanel', () => {
  test('is a docked section named by its title, with English copy by default', () => {
    const body = panel()
    const root = slot(body, 'assistant-panel')

    expect(root?.tagName).toBe('SECTION')
    expect(root?.getAttribute('data-placement')).toBe('docked')
    expect(root?.getAttribute('data-expanded')).toBe('false')
    expect(nameOf(body, root)).toBe('Assistant')
    expect(body.textContent).toContain('Beta')
    expect(slot(body, 'assistant-disclaimer')?.textContent).toBe(
      'Answers can be wrong. Check them before you publish.',
    )
    expect(placeholderOf(body, 'Message to the assistant')).toBe(
      'Ask about this flow…',
    )
  })

  test('labels, badge and placeholder replace the defaults', () => {
    const body = panel({
      badge: false,
      labels: { send: 'Go', title: 'Copilot' },
      placeholder: 'Ask anything',
    })

    expect(nameOf(body, slot(body, 'assistant-panel'))).toBe('Copilot')
    expect(button(body, 'Go')).not.toBeNull()
    expect(body.textContent).not.toContain('Beta')
    expect(placeholderOf(body, 'Message to the assistant')).toBe('Ask anything')
  })

  test('without messages it greets and lists the suggestions it has', () => {
    const body = panel({ suggestions })
    const list = slot(body, 'assistant-suggestions')

    expect(body.textContent).toContain('Hello')
    expect(nameOf(body, list)).toBeTruthy()
    expect(list?.querySelectorAll('button')).toHaveLength(2)
    expect(body.querySelector('[role="log"]')).toBeNull()

    expect(slot(panel(), 'assistant-suggestions')).toBeNull()
  })

  test('messages replace the greeting with the log', () => {
    const body = panel({ messages, suggestions })

    expect(body.querySelector('[role="log"]')?.textContent).toContain(
      'The provider timed out.',
    )
    expect(slot(body, 'assistant-empty')).toBeNull()
  })

  test('says that it is typing after the last message', () => {
    const log = panel({ messages, typing: true }).querySelector('[role="log"]')
    const status = log?.querySelector('[role="status"]')

    expect(status?.textContent).toBeTruthy()
    expect(log?.textContent?.endsWith(status?.textContent ?? '')).toBe(true)
  })

  test('a failed answer is an alert, with a retry only when it can be asked again', () => {
    const alone = panel({ messages: failed })
    const body = panel({ messages: failed, onRetry: () => undefined })
    const retry = 'button:not([aria-label])'

    expect(alone.querySelector('[role="alert"]')?.textContent).toContain(
      'No answer.',
    )
    expect(alone.querySelector('[role="log"]')?.querySelector(retry)).toBeNull()
    expect(
      body.querySelector('[role="log"]')?.querySelector(retry),
    ).not.toBeNull()
  })

  test('a header action needs its callback', () => {
    const actions = slot(panel(), 'assistant-actions')
    expect(actions?.querySelectorAll('button')).toHaveLength(0)

    const one = slot(panel({ onHistory: () => undefined }), 'assistant-actions')
    expect(one?.querySelectorAll('button')).toHaveLength(1)
  })
})

describe('AssistantComposer', () => {
  test('cannot send an empty draft, and attaches only with a callback', () => {
    const labels = { attach: 'Attach', send: 'Send' }
    const body = draw(
      <AssistantComposer labels={labels} onSend={() => undefined} />,
    )
    expect(button(body, 'Send')?.hasAttribute('disabled')).toBe(true)
    expect(button(body, 'Attach')).toBeNull()

    const attaching = draw(
      <AssistantComposer
        labels={labels}
        onAttach={() => undefined}
        onSend={() => undefined}
      />,
    )
    expect(button(attaching, 'Attach')).not.toBeNull()
  })
})
