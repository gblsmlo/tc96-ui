import { expect, test } from 'bun:test'
import type { ActionBarProps } from './action-bar'

await import('../test/dom')

const { renderToString } = await import('react-dom/server')
const { ActionBar } = await import('./action-bar')

const draw = (props: Partial<ActionBarProps> = {}) => {
  const root = document.createElement('div')
  root.innerHTML = renderToString(
    <ActionBar
      actions={[{ items: [{ label: 'Archive' }], label: 'Main' }]}
      selectedCount={1}
      {...props}
    />,
  )
  return root
}

test('draws nothing while no record is selected', () => {
  expect(draw({ notice: 'Read me', selectedCount: 0 }).innerHTML).toBe('')
})

test('writes how many records are selected', () => {
  expect(draw({ selectedCount: 4 }).textContent).toContain('4 selected')
  expect(
    draw({ formatSelection: (count) => `${count} rows` }).textContent,
  ).toContain('1 rows')
})

test('a shortcut stays out of the name of its action', () => {
  const action = draw({
    actions: [{ items: [{ label: 'Archive', shortcut: 'E' }] }],
  }).querySelector('button')

  expect(action?.getAttribute('aria-label')).toBe('Archive')
  expect(action?.querySelector('kbd')?.textContent).toBe('E')
})

test('a disabled action says why', () => {
  const reason = 'Pick records of one kind'
  const drawAction = (disabled: boolean) =>
    draw({
      actions: [
        { items: [{ disabled, disabledReason: reason, label: 'Archive' }] },
      ],
    }).querySelector('button')

  expect(drawAction(true)?.getAttribute('aria-description')).toBe(reason)
  expect(drawAction(false)?.hasAttribute('aria-description')).toBe(false)
})

test('announces the notice outside the toolbar', () => {
  const root = draw({ notice: 'Read me' })

  expect(root.querySelector('output')?.textContent).toBe('Read me')
  expect(root.querySelector('[role="toolbar"] output')).toBeNull()
})

test('the clear button and the move handle need their props', () => {
  const names = (props?: Partial<ActionBarProps>) =>
    [...draw(props).querySelectorAll('button')].map((button) =>
      button.getAttribute('aria-label'),
    )

  expect(names()).toEqual(['Archive'])
  expect(names({ movable: true, onClearSelection: () => undefined })).toEqual([
    'Move action bar',
    'Archive',
    'Clear selection',
  ])
})
