import { afterEach, expect, mock, spyOn, test } from 'bun:test'

await import('../../../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const clipboard = await import('@tc96/core/helpers/clipboard')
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

test('a masked property copies the whole value the app gives', () => {
  const write = spyOn(clipboard, 'copyToClipboard').mockReturnValue(
    Promise.resolve(),
  )
  try {
    const propertyCopyText = mock((id: string) =>
      id === 'taxId' ? '12.345.678/0001-95' : undefined,
    )
    render(
      <RecordSingleContacts2
        properties={{
          email: 'ana@example.com',
          owner: null,
          phone: null,
          tags: [],
          taxId: '**.345.678/****-**',
        }}
        propertyCopyText={propertyCopyText}
        title="Example Foods"
      />,
    )
    const [taxId, email] = within(
      screen.getByRole('group', { name: 'Properties' }),
    ).getAllByRole('button', { name: /copy/i })

    fireEvent.click(taxId as HTMLElement)
    expect(write).toHaveBeenLastCalledWith('12.345.678/0001-95')
    fireEvent.click(email as HTMLElement)
    expect(write).toHaveBeenLastCalledWith('ana@example.com')
    expect(propertyCopyText.mock.calls).toEqual([['taxId'], ['email']])
  } finally {
    write.mockRestore()
  }
})
