import { describe, expect, mock, test } from 'bun:test'
import type { FlowStepType } from '@tc96/patterns/flow/canvas/core'
import { createFlowEditorHandlers } from './create-flow-editor-handlers'
import type { FlowEditorProps } from './types'
import type { FlowPageState } from './use-flow-page-state'

const mail: FlowStepType = { group: 'g', id: 'mail', label: 'Mail' }
const form: FlowStepType = {
  group: 'g',
  id: 'form',
  kind: 'trigger',
  label: 'Form',
}
const position = { x: 10, y: 20 }
const step = (id: string) => ({
  id,
  name: id,
  position: { x: 0, y: 0 },
  type: 'mail',
})
const toOnly = { id: 'a-b', source: 'a', target: 'b' }
const toYes = { id: 'b-c', source: 'b', target: 'c' }
const toNo = { id: 'b-d', source: 'b', target: 'd' }

const editor = (selectedStepId: string | null, locked = false) => {
  const onStepAdd = mock<NonNullable<FlowEditorProps['onStepAdd']>>()
  const handlers = createFlowEditorHandlers(
    {
      connections: [toOnly, toYes, toNo],
      onStepAdd,
      selectedStepId,
      stepTypes: [mail, form],
      steps: ['a', 'b', 'c', 'd'].map(step),
    },
    { locked } as FlowPageState,
  )
  return { handlers, onStepAdd }
}

describe('a click on the library', () => {
  test('splits the only connection that leaves the selected step', () => {
    const { handlers, onStepAdd } = editor('a')
    handlers.onLibraryAdd(mail)
    expect(onStepAdd.mock.calls[0]?.[1]).toMatchObject({
      after: 'a',
      connection: toOnly,
    })
  })

  test('starts a new path when the selected step has several or none', () => {
    for (const id of ['b', 'c']) {
      const { handlers, onStepAdd } = editor(id)
      handlers.onLibraryAdd(mail)
      expect(onStepAdd.mock.calls[0]?.[1]?.after).toBe(id)
      expect(onStepAdd.mock.calls[0]?.[1]?.connection).toBeUndefined()
    }
  })

  test('adds a trigger, or any step with no selection, unconnected', () => {
    const selected = editor('a')
    selected.handlers.onLibraryAdd(form)
    expect(selected.onStepAdd.mock.calls).toEqual([[form]])

    const free = editor(null)
    free.handlers.onLibraryAdd(mail)
    expect(free.onStepAdd.mock.calls).toEqual([[mail]])
  })
})

test('a drop on a connection splits it, and elsewhere only has a position', () => {
  const { handlers, onStepAdd } = editor('a')
  handlers.onStepDrop(mail, position, toYes)
  handlers.onStepDrop(mail, position)
  expect(onStepAdd.mock.calls).toEqual([
    [mail, { after: 'b', connection: toYes, position }],
    [mail, { position }],
  ])
})

test('a branch never splits the connection of the step', () => {
  const { handlers, onStepAdd } = editor(null)
  handlers.insertStep(mail, { branch: true, stepId: 'a' })
  expect(onStepAdd.mock.calls[0]?.[1]?.connection).toBeUndefined()
})

test('a locked flow adds nothing', () => {
  const { handlers, onStepAdd } = editor('a', true)
  handlers.onLibraryAdd(mail)
  handlers.onStepDrop(mail, position, toYes)
  handlers.insertStep(mail, { stepId: 'a' })
  expect(onStepAdd).not.toHaveBeenCalled()
})
