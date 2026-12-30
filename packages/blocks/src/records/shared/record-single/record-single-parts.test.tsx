import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../../test/dom')

const { cleanup, render, screen } = await import('@testing-library/react')
const { RecordSingleCrm1 } =
  await import('../../record-single-crm/record-single-crm-1')
const { RecordSingleContacts2 } =
  await import('../../record-single-contacts/record-single-contacts-2')

afterEach(cleanup)

const loaded = {
  activities: [
    {
      actor: { id: 'bruno', kind: 'person', label: 'Bruno Lima' },
      at: '2026-12-01T12:00:00Z',
      body: 'Called the client',
      id: 'comment',
      kind: 'comment',
    },
  ],
  activitySeenAt: '2026-11-01T12:00:00Z',
  attention: [{ id: 'call', title: 'Call Marta' }],
  groups: {
    associations: [{ id: 'ana', section: 'contacts', title: 'Ana Souza' }],
  },
  title: 'Annual plan',
} as const

test('a page that loads another record shows nothing of the one before', () => {
  const { rerender } = render(<RecordSingleCrm1 {...loaded} />)
  const seen = ['Annual plan', 'Ana Souza', 'Call Marta', '1 new']
  for (const text of seen) expect(screen.getByText(text)).toBeTruthy()
  expect(screen.getByRole('article', { name: 'Annual plan' })).toBeTruthy()

  rerender(<RecordSingleCrm1 {...loaded} pending />)
  for (const text of seen) expect(screen.queryByText(text)).toBeNull()
  expect(screen.queryByRole('article', { name: 'Annual plan' })).toBeNull()
})

test('only the groups the app lists have an add button', () => {
  const adds = () =>
    ['New association', 'New document', 'New lead'].filter((name) =>
      screen.queryByRole('button', { name }),
    )
  const page = { onAdd: mock(), title: 'Example Foods' }
  const { rerender } = render(<RecordSingleContacts2 {...page} />)
  expect(adds()).toEqual(['New association', 'New document', 'New lead'])

  rerender(<RecordSingleContacts2 {...page} addableGroups={['documents']} />)
  expect(adds()).toEqual(['New document'])
})

test('a page locks and hides its properties one by one', () => {
  const page = { onPropertiesChange: mock(), title: 'Annual plan' }
  const fields = () => screen.getByRole('group', { name: 'Properties' })
  const { rerender } = render(<RecordSingleCrm1 {...page} />)
  expect(fields().textContent).toContain('Phone')
  const editable = fields().querySelectorAll('button, input').length

  rerender(
    <RecordSingleCrm1
      {...page}
      propertyAccess={{ amount: 'readOnly', phone: 'hidden' }}
    />,
  )
  expect(fields().textContent).not.toContain('Phone')
  expect(fields().textContent).toContain('Amount')
  expect(fields().querySelectorAll('button, input').length).toBeLessThan(
    editable - 1,
  )
})
