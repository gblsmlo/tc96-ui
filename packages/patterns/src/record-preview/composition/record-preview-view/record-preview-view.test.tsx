import { afterEach, expect, mock, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { act, cleanup, render, screen, within } =
  await import('@testing-library/react')
const { defineRecordGroup } =
  await import('../../../record-group/lib/record-group-schema')
const { defineRecordPreview } = await import('../../lib/record-preview-schema')
const { RecordPreviewView } = await import('./record-preview-view')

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
    { id: 'notice', kind: 'slot' },
    { group: details, id: 'details', kind: 'group' },
    { group: files, id: 'files', kind: 'group' },
  ],
})

const tabs = defineRecordPreview({
  display: 'tabs',
  tabs: [
    {
      icon: 'status',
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

const base = {
  moreActions: [{ id: 'duplicate', label: 'Duplicate' }],
  onExpand: mock(),
  onMoreAction: mock(),
  onOpenChange: mock(),
  open: true,
  title: 'Task 42',
}

const commands = () =>
  ['More', 'Open'].filter((name) => screen.queryByRole('button', { name }))

test('draws the sections in the order of the schema, each group a card', async () => {
  await draw(
    <RecordPreviewView
      {...base}
      schema={groups}
      slots={{ notice: <p>Waiting</p> }}
      value={value}
    />,
  )
  const regions = within(screen.getByRole('dialog')).getAllByRole('region')

  expect(screen.getByText('Waiting')).toBeTruthy()
  expect(regions.map((region) => region.getAttribute('data-variant'))).toEqual([
    'card',
    'card',
  ])
  expect(regions[0]?.compareDocumentPosition(regions[1] as HTMLElement)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  )
})

test('a tab draws its icon from the vocabulary, as a group does', async () => {
  await draw(<RecordPreviewView {...base} schema={tabs} value={value} />)

  expect(
    screen.getByRole('tab', { name: 'Overview' }).querySelector('svg'),
  ).toBeTruthy()
  expect(
    screen.getByRole('tab', { name: 'Files' }).querySelector('svg'),
  ).toBeNull()
})

test('while it loads the labels stay and the slots and commands go', async () => {
  await draw(
    <RecordPreviewView
      {...base}
      footer={<p>Footer</p>}
      schema={groups}
      slots={{ notice: <p>Waiting</p> }}
      status="loading"
      title={undefined}
    />,
  )

  expect(screen.getByRole('dialog', { name: 'Record' })).toBeTruthy()
  expect(
    screen.getByRole('region', { name: 'Details' }).getAttribute('aria-busy'),
  ).toBe('true')
  expect(screen.queryByText('Waiting')).toBeNull()
  expect(screen.queryByText('Footer')).toBeNull()
  expect(commands()).toEqual([])
})

test('a slot with its own loading state stays while the record loads', async () => {
  const schema = defineRecordPreview({
    display: 'groups',
    sections: [{ id: 'feed', keepWhileLoading: true, kind: 'slot' }],
  })
  await draw(
    <RecordPreviewView
      {...base}
      schema={schema}
      slots={{ feed: <p>Loading feed</p> }}
      status="loading"
    />,
  )

  expect(screen.queryByText('Loading feed')).not.toBeNull()
})

test('a null value is a record that was not found', async () => {
  await draw(<RecordPreviewView {...base} schema={groups} value={null} />)

  expect(screen.getByText('Record not found')).toBeTruthy()
  expect(screen.queryByRole('region')).toBeNull()
  expect(commands()).toEqual([])
})

test('the menu needs both its actions and its handler', async () => {
  const { rerender } = await draw(
    <RecordPreviewView {...base} schema={groups} value={value} />,
  )
  expect(commands()).toEqual(['More', 'Open'])

  await act(async () =>
    rerender(
      <RecordPreviewView
        {...base}
        onMoreAction={undefined}
        schema={groups}
        value={value}
      />,
    ),
  )
  expect(commands()).toEqual(['Open'])
})
