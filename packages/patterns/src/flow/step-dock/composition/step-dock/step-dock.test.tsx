import { expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import { renderToString } from 'react-dom/server'
import type { FlowStepDockProps } from '../../types'
import { FlowStepDock } from './step-dock'

const draw = (props?: Partial<FlowStepDockProps>) =>
  new JSDOM(
    renderToString(
      <FlowStepDock
        groups={[
          {
            label: 'Messages',
            types: [{ group: 'Messages', id: 'email', label: 'Send e-mail' }],
          },
          {
            label: 'Data',
            types: [{ group: 'Data', id: 'read', label: 'Read record' }],
          },
        ]}
        onPick={() => undefined}
        {...props}
      />,
    ),
  ).window.document.body

const triggersIn = (body: HTMLElement) => [
  ...body.querySelectorAll<HTMLButtonElement>('[role="toolbar"] button'),
]

test('is a vertical toolbar with one trigger per group, in order', () => {
  const body = draw({ labels: { title: 'Library' } })
  const bar = body.querySelector('[role="toolbar"]')

  expect(bar?.getAttribute('aria-label')).toBe('Library')
  expect(bar?.getAttribute('aria-orientation')).toBe('vertical')
  expect(triggersIn(body).map((trigger) => trigger.textContent)).toEqual([
    'Messages',
    'Data',
  ])
})

test('shows the icon of the group, then the one of its first step, then one of its kind', () => {
  const body = draw({
    groupIcons: { Messages: <i id="group" /> },
    icons: { email: <i id="email" />, read: <i id="read" /> },
  })
  const [messages, data] = triggersIn(body)

  expect(messages.querySelector('i')?.id).toBe('group')
  expect(data.querySelector('i')?.id).toBe('read')
  expect(triggersIn(draw())[0].querySelector('svg')).not.toBeNull()
})

test('disabled turns every trigger off', () => {
  const states = triggersIn(draw({ disabled: true })).map(
    (trigger) =>
      trigger.disabled || trigger.getAttribute('aria-disabled') === 'true',
  )

  expect(states).toEqual([true, true])
})

test('without groups there is no bar', () => {
  expect(draw({ groups: [] }).querySelector('[role="toolbar"]')).toBeNull()
})
