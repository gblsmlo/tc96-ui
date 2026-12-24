import { afterEach, expect, mock, test } from 'bun:test'
import { PlusIcon } from '@phosphor-icons/react'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { RecordGroupActionMenu } = await import('./record-group-action-menu')

afterEach(cleanup)

test('lists its items and separators in order', async () => {
  render(
    <RecordGroupActionMenu
      icon={PlusIcon}
      items={[
        { id: 'document', label: 'Document' },
        { type: 'separator' },
        { id: 'upload', label: 'Upload a file' },
      ]}
      label="Add record"
      onSelect={mock()}
    />,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Add record' }))
  const menu = await screen.findByRole('menu', { name: 'Add record' })

  expect(
    [...menu.querySelectorAll('[role="menuitem"], [role="separator"]')].map(
      (entry) => entry.textContent || 'separator',
    ),
  ).toEqual(['Document', 'separator', 'Upload a file'])
})

test('without items there is no button', () => {
  render(
    <RecordGroupActionMenu
      icon={PlusIcon}
      items={[]}
      label="Add record"
      onSelect={mock()}
    />,
  )

  expect(screen.queryByRole('button')).toBeNull()
})

test('disabled, it does not open', () => {
  render(
    <RecordGroupActionMenu
      disabled
      icon={PlusIcon}
      items={[{ id: 'document', label: 'Document' }]}
      label="Add record"
      onSelect={mock()}
    />,
  )
  const trigger = screen.getByRole('button', { name: 'Add record' })
  fireEvent.click(trigger)

  expect(trigger.hasAttribute('disabled')).toBe(true)
  expect(screen.queryByRole('menu')).toBeNull()
})
