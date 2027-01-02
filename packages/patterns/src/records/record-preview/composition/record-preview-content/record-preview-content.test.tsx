import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { act, cleanup, render, screen } = await import('@testing-library/react')
const { defineRecordGroup } =
  await import('../../../record-group/lib/record-group-schema')
const { defineRecordPreview } = await import('../../lib/record-preview-schema')
const { RecordPreviewContent } = await import('./record-preview-content')

afterEach(cleanup)

const draw = (ui: ReactElement) => act(async () => render(ui))

const details = defineRecordGroup({
  display: 'fields',
  fields: [{ id: 'type', kind: 'text', label: 'Type' }],
  title: 'Details',
})

const files = defineRecordGroup({ display: 'list', title: 'Files' })

const groups = defineRecordPreview({
  display: 'groups',
  sections: [
    { group: details, id: 'details', kind: 'group' },
    { group: files, id: 'files', kind: 'group' },
  ],
})

const tabs = defineRecordPreview({
  display: 'tabs',
  tabs: [
    {
      id: 'overview',
      label: 'Overview',
      sections: [{ group: details, id: 'details', kind: 'group' }],
    },
    {
      id: 'files',
      label: 'Files',
      sections: [{ group: files, id: 'files', kind: 'group' }],
    },
  ],
})

const value = { details: { type: 'Feature' }, files: [] }

test('draws the groups on the page, with no dialog around them', async () => {
  await draw(<RecordPreviewContent schema={groups} value={value} />)

  expect(screen.getByRole('region', { name: 'Details' })).toBeTruthy()
  expect(screen.getByRole('region', { name: /^Files/ })).toBeTruthy()
  expect(screen.queryByRole('dialog')).toBeNull()
})

test('opens in the default tab and mounts only its groups', async () => {
  await draw(
    <RecordPreviewContent defaultTab="files" schema={tabs} value={value} />,
  )

  expect(
    screen.getByRole('tab', { name: 'Files' }).getAttribute('aria-selected'),
  ).toBe('true')
  expect(screen.queryByRole('region', { name: 'Details' })).toBeNull()
})

test('keeps the tabs and the labels while the record loads', async () => {
  await draw(<RecordPreviewContent schema={tabs} status="loading" />)

  expect(screen.getAllByRole('tab')).toHaveLength(2)
  expect(screen.getByText('Type')).toBeTruthy()
})

test('a null value shows the not found state', async () => {
  await draw(<RecordPreviewContent schema={tabs} value={null} />)

  expect(screen.getByText('Record not found')).toBeTruthy()
  expect(screen.queryByRole('tab')).toBeNull()
})

test('the error state offers a retry only with its handler', async () => {
  const { rerender } = await draw(
    <RecordPreviewContent schema={tabs} status="error" />,
  )
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

  await act(async () =>
    rerender(
      <RecordPreviewContent onRetry={() => {}} schema={tabs} status="error" />,
    ),
  )
  expect(screen.getByRole('button', { name: 'Try again' })).toBeTruthy()
})
