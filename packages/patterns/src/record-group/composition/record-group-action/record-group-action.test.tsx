import { afterEach, expect, test } from 'bun:test'
import { PlusIcon } from '@phosphor-icons/react'

await import('../../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')
const { RecordGroupAction } = await import('./record-group-action')

afterEach(cleanup)

test('with an icon, the label is its name and not its text', () => {
  render(<RecordGroupAction icon={PlusIcon} label="Add property" />)

  expect(screen.getByRole('button', { name: 'Add property' }).textContent).toBe(
    '',
  )
})

test('without an icon, the label is its text', () => {
  render(<RecordGroupAction label="View all" />)

  expect(screen.getByRole('button', { name: 'View all' }).textContent).toBe(
    'View all',
  )
})

test('a disabled action reaches the button', () => {
  render(<RecordGroupAction disabled icon={PlusIcon} label="Add property" />)

  expect(
    screen
      .getByRole('button', { name: 'Add property' })
      .hasAttribute('disabled'),
  ).toBe(true)
})
