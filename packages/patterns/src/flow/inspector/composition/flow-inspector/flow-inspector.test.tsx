import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import type { ReactElement } from 'react'
import type { Root } from 'react-dom/client'

const { setDocked } = await import('../../test/dom')

const { act } = await import('react')
const { createRoot } = await import('react-dom/client')
const { FlowInspector } = await import('./flow-inspector')
const { FlowInspectorDetails } =
  await import('../flow-inspector-details/flow-inspector-details')
const { FlowInspectorLogs } =
  await import('../flow-inspector-logs/flow-inspector-logs')
const { FlowInspectorStatus } =
  await import('../flow-inspector-status/flow-inspector-status')

const ignore = () => undefined

let root: Root

const draw = async (element: ReactElement) => {
  await act(async () => root.render(element))
  return document.body
}

const inspector = (
  props?: Partial<Parameters<typeof FlowInspector>[0]>,
): ReactElement => (
  <FlowInspector
    build={<p>Build content</p>}
    logs={<p>Logs content</p>}
    onClose={ignore}
    onTabChange={ignore}
    open
    status={<p>Status content</p>}
    tab="build"
    title="Send message"
    {...props}
  />
)

const slot = (body: HTMLElement, name: string) =>
  body.querySelector(`[data-slot="${name}"]`)

const region = (body: HTMLElement, name: string) =>
  [...body.querySelectorAll('[data-slot="record-group"]')].find(
    (group) => group.querySelector('h2')?.textContent === name,
  ) ?? null

beforeEach(() => {
  const host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  document.body.replaceChildren()
  setDocked(true)
})

describe('FlowInspector', () => {
  test('docks as a named aside with the title, the badge and the current tab', async () => {
    const body = await draw(inspector({ badge: 'Action', tab: 'logs' }))
    const aside = body.querySelector('aside[aria-label="Step details"]')

    expect(aside?.getAttribute('data-docked')).toBe('true')
    expect(aside?.hasAttribute('inert')).toBe(false)
    expect(aside?.querySelector('h2')?.textContent).toBe('Send message')
    expect(aside?.textContent).toContain('Action')
    expect(aside?.textContent).toContain('Logs content')
    expect(aside?.textContent).not.toContain('Build content')
  })

  test('closed it is inert, and below md it draws nothing', async () => {
    const docked = await draw(inspector({ open: false }))
    expect(docked.querySelector('aside')?.hasAttribute('inert')).toBe(true)

    setDocked(false)
    const small = await draw(inspector({ open: false }))
    expect(small.querySelector('aside, [role="dialog"]')).toBeNull()
  })

  test('says that nothing reaches the step in the build tab only', async () => {
    const status = await draw(inspector({ tab: 'status', unconnected: true }))
    expect(status.querySelector('[role="alert"]')).toBeNull()

    const build = await draw(inspector({ unconnected: true }))
    expect(build.querySelectorAll('[role="alert"]')).toHaveLength(1)
  })

  test('draws the footer only with children', async () => {
    const without = await draw(inspector())
    expect(slot(without, 'flow-inspector-footer')).toBeNull()

    const body = await draw(inspector({ children: 'Save step' }))
    expect(slot(body, 'flow-inspector-footer')?.textContent).toBe('Save step')
  })

  test('its labels name the panel, the close button and the parts inside', async () => {
    const body = await draw(
      inspector({
        build: (
          <FlowInspectorDetails
            items={[{ id: 'type', label: 'Tipo', value: 'Ação' }]}
          />
        ),
        labels: { close: 'Fechar', details: 'Detalhes', title: 'Passo' },
      }),
    )

    expect(body.querySelector('aside')?.getAttribute('aria-label')).toBe(
      'Passo',
    )
    expect(body.querySelector('button[aria-label="Fechar"]')).not.toBeNull()
    expect(region(body, 'Detalhes')).not.toBeNull()
  })
})

describe('FlowInspectorDetails', () => {
  test('lists the items that hold something, in order, and the owner by name and initials', async () => {
    const body = await draw(
      <FlowInspectorDetails
        items={[
          { id: 'type', label: 'Type', value: 'Action' },
          { id: 'description', label: 'Description' },
          { id: 'inputs', label: 'Inputs', value: null },
          { id: 'owner', label: 'Owner', owner: { name: 'Ana Souza' } },
        ]}
      />,
    )

    expect(
      [...body.querySelectorAll('dt')].map((term) => term.textContent),
    ).toEqual(['Type', 'Owner'])
    expect(body.querySelectorAll('dd')[1]?.textContent).toBe('ASAna Souza')
  })
})

describe('FlowInspectorStatus', () => {
  test('groups the last run and the test runs, with the abandonment', async () => {
    const body = await draw(
      <FlowInspectorStatus
        durationMs={1500}
        runId="run_1"
        stats={{ completed: 6, entered: 8 }}
        status="failed"
      />,
    )
    const last = region(body, 'Last run')?.textContent
    const tests = region(body, 'Test runs')?.textContent

    expect(last).toContain('Failed')
    expect(last).toContain('run_1')
    expect(tests).toContain('25%')
    expect(slot(body, 'flow-inspector-status-note')).toBeNull()
  })

  test('draws only the group it receives', async () => {
    const body = await draw(<FlowInspectorStatus status="success" />)

    expect(region(body, 'Last run')).not.toBeNull()
    expect(region(body, 'Test runs')).toBeNull()
  })

  test('says so when no run reached the step', async () => {
    const body = await draw(
      <FlowInspectorStatus
        stats={{ completed: 0, entered: 0 }}
        status="not-run"
      />,
    )

    expect(slot(body, 'flow-inspector-status-note')).not.toBeNull()
    expect(region(body, 'Test runs')?.textContent).toContain('—')
  })
})

describe('FlowInspectorLogs', () => {
  const entries = [
    {
      description: '1,842 tokens',
      id: 'a',
      sequence: 1,
      status: 'success' as const,
      stepId: 's1',
      stepName: 'Claude',
    },
    {
      id: 'b',
      sequence: 2,
      status: 'failed' as const,
      stepId: 's2',
      stepName: 'Resend',
    },
  ]
  const logs = (props?: Partial<Parameters<typeof FlowInspectorLogs>[0]>) => (
    <FlowInspectorLogs
      entries={entries}
      filter="all"
      onFilterChange={ignore}
      {...props}
    />
  )

  test('lists each entry with its step, its order and the name of its status', async () => {
    const body = await draw(logs())
    const items = [...body.querySelectorAll('li')]

    expect(items).toHaveLength(2)
    expect(items[0]?.textContent).toContain('Claude')
    expect(items[0]?.textContent).toContain('#1')
    expect(items[0]?.textContent).toContain('1,842 tokens')
    expect(
      items[1]?.querySelector('[role="img"]')?.getAttribute('aria-label'),
    ).toBe('Failed')
  })

  test('the action of the empty list needs its callback', async () => {
    const body = await draw(logs({ emptyActionLabel: 'Run', entries: [] }))

    expect(slot(body, 'flow-inspector-logs-empty')).not.toBeNull()
    expect(
      slot(body, 'flow-inspector-logs-empty')?.querySelector('button'),
    ).toBeNull()
  })
})
