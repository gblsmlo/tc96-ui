import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import type { FlowStepType } from '../../../canvas/core'
import type { FlowStepLibraryProps } from '../../types'
import { FlowRunCard } from '../flow-run-card/flow-run-card'
import { FlowStepLibrary } from './step-library'

const sendEmail: FlowStepType = {
  description: 'Sends a message by e-mail',
  group: 'Messages',
  id: 'send-email',
  kind: 'action',
  label: 'Send e-mail',
}

const readRecord: FlowStepType = {
  group: 'Data',
  id: 'read-record',
  kind: 'trigger',
  label: 'Read record',
}

const draw = (element: ReactElement) =>
  new JSDOM(renderToString(element)).window.document.body

const library = (props?: Partial<FlowStepLibraryProps>) =>
  draw(
    <FlowStepLibrary
      groups={[
        { label: 'Messages', types: [sendEmail] },
        { label: 'Data', types: [readRecord] },
      ]}
      onAdd={() => undefined}
      {...props}
    />,
  )

const panelIn = (body: HTMLElement) => {
  const panel = body.querySelector('section')
  if (!panel) throw new Error('The library was not drawn.')
  return panel
}

const itemIn = (body: HTMLElement) =>
  body.querySelector('[data-slot="flow-step-library-item"]')

const textOf = (body: HTMLElement, id: string | null | undefined) =>
  id ? body.ownerDocument.getElementById(id)?.textContent : undefined

describe('FlowStepLibrary', () => {
  test('is a region named by its title and the number of steps', () => {
    const body = library({ labels: { title: 'Library' } })
    const panel = panelIn(body)

    expect(textOf(body, panel.getAttribute('aria-labelledby'))).toBe('Library2')
  })

  test('has a filter only when there is more than one group', () => {
    const filterIn = (body: HTMLElement) =>
      body.querySelector('[data-slot="record-group-filter-trigger"]')

    expect(filterIn(library())?.getAttribute('aria-label')).toBe('Filter steps')
    expect(
      filterIn(library({ groups: [{ label: 'Data', types: [readRecord] }] })),
    ).toBeNull()
  })

  test('groups the steps under their label, each a draggable button with its description', () => {
    const body = library()
    const button = itemIn(body)

    expect(
      [...body.querySelectorAll('fieldset > legend')].map(
        (legend) => legend.textContent,
      ),
    ).toEqual(['Messages', 'Data'])
    expect(button?.getAttribute('draggable')).toBe('true')
    expect(textOf(body, button?.getAttribute('aria-describedby'))).toBe(
      'Sends a message by e-mail',
    )
  })

  test('collapsed it keeps the names and drops the descriptions', () => {
    const body = library({ collapsed: true })
    const button = itemIn(body)

    expect(
      textOf(body, panelIn(body).getAttribute('aria-labelledby')),
    ).toBeTruthy()
    expect(panelIn(body).hasAttribute('aria-describedby')).toBe(false)
    expect(button?.getAttribute('aria-label') ?? button?.textContent).toContain(
      'Send e-mail',
    )
    expect(button?.hasAttribute('aria-describedby')).toBe(false)
    expect(body.textContent).not.toContain('Sends a message by e-mail')
  })

  test('while loading it is busy and holds no button', () => {
    const body = library({ loading: true })

    expect(panelIn(body).getAttribute('aria-busy')).toBe('true')
    expect(body.querySelector('button')).toBeNull()
  })

  test('without groups it says so', () => {
    const body = library({ groups: [], labels: { empty: 'No steps' } })

    expect(body.textContent).toContain('No steps')
    expect(body.querySelector('fieldset')).toBeNull()
  })
})

describe('FlowRunCard', () => {
  const progressOf = (body: HTMLElement) =>
    body.querySelector('[role="progressbar"]')?.getAttribute('aria-label')

  test('names the status and the progress, and the note wins over the count', () => {
    const body = draw(
      <FlowRunCard
        run={{
          completed: 2,
          note: 'Send e-mail failed',
          status: 'failed',
          total: 4,
        }}
      />,
    )

    expect(
      body.querySelector('[role="region"]')?.getAttribute('data-status'),
    ).toBe('failed')
    expect(body.textContent).toContain('Failed')
    expect(body.textContent).toContain('Send e-mail failed')
    expect(progressOf(body)).toBe('Last run: 50%')
  })

  test('without a note it counts the steps', () => {
    const body = draw(
      <FlowRunCard run={{ completed: 3, status: 'success', total: 3 }} />,
    )

    expect(body.textContent).toContain('3 of 3 steps completed')
  })

  test('a flow without steps is at zero', () => {
    const body = draw(
      <FlowRunCard run={{ completed: 0, status: 'not-run', total: 0 }} />,
    )

    expect(progressOf(body)).toBe('Last run: 0%')
  })
})
