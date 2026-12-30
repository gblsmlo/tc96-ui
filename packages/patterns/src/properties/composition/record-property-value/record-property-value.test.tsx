import { afterEach, expect, mock, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const { defineRecordProperties } = await import('../../core')
const { RecordPropertyValue } = await import('./record-property-value')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const schema = defineRecordProperties({
  properties: [
    {
      id: 'channel',
      kind: 'select',
      label: 'Channel',
      options: [
        { label: 'Email', value: 'email' },
        { label: 'Phone', value: 'phone' },
      ],
    },
    { id: 'owner', kind: 'person', label: 'Owner' },
    { id: 'code', kind: 'text', label: 'Code', readOnly: true },
  ],
})
const [channel, owner, code] = schema.properties

test('the kind of the property picks the display, named by its label', () => {
  if (!(channel && owner)) throw new Error('The schema lost a property.')
  const view = draw(
    <>
      <RecordPropertyValue
        onValueChange={() => undefined}
        property={channel}
        value="email"
      />
      <RecordPropertyValue
        options={[{ label: 'Ana Souza', value: 'ana' }]}
        property={owner}
        value="ana"
      />
    </>,
  )

  expect(view.getByRole('combobox', { name: 'Channel: Email' })).toBeDefined()
  expect(view.getByRole('img', { name: 'Owner: Ana Souza' })).toBeDefined()
})

test('a read-only property stays so with a handler', () => {
  if (!code) throw new Error('The schema lost a property.')
  const view = draw(
    <RecordPropertyValue
      onValueChange={() => undefined}
      property={code}
      value="TC-104"
    />,
  )

  expect(view.getByText('TC-104')).toBeDefined()
  expect(view.queryByRole('button')).toBeNull()
  expect(view.queryByRole('textbox')).toBeNull()
})

const contact = defineRecordProperties({
  properties: [
    { id: 'phone', kind: 'phone', label: 'Phone' },
    { id: 'email', kind: 'email', label: 'Email' },
  ],
})

test.each([
  [
    'phone',
    contact.properties[0],
    '+5511987654321',
    '+5511912345678',
    '+55 11 98765 4321',
  ],
  [
    'email',
    contact.properties[1],
    'ana@acme.test',
    'bia@acme.test',
    'ana@acme.test',
  ],
] as const)(
  'one %s is changed and cleared as a single value',
  async (_kind, property, stored, typed, shown) => {
    const onValueChange = mock()
    render(
      <RecordPropertyValue
        onValueChange={onValueChange}
        property={property}
        value={stored}
      />,
    )
    const trigger = screen.getByRole('button', {
      name: `${property.label}: ${shown}`,
    })

    for (const [text, expected] of [
      [typed, typed],
      ['', null],
    ] as const) {
      fireEvent.click(trigger)
      fireEvent.change(
        await screen.findByRole('textbox', { name: property.label }),
        { target: { value: text } },
      )
      expect(screen.queryByRole('button', { name: 'Add another' })).toBeNull()
      fireEvent.click(screen.getByRole('button', { name: 'Save' }))
      expect(onValueChange).toHaveBeenLastCalledWith(expected)
    }
  },
)

test('an invalid phone is refused in the field and never reaches the handler', async () => {
  const onValueChange = mock()
  render(
    <RecordPropertyValue
      onValueChange={onValueChange}
      property={contact.properties[0]}
      value={null}
    />,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Phone' }))
  fireEvent.change(await screen.findByRole('textbox', { name: 'Phone' }), {
    target: { value: '123' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Save' }))

  expect(screen.getByRole('alert').textContent).toBe(
    'Enter a valid phone number.',
  )
  expect(onValueChange).not.toHaveBeenCalled()
})

test('saving an entry does not submit the form around the field', async () => {
  const onSubmit = mock()
  render(
    <form onSubmit={onSubmit}>
      <RecordPropertyValue
        onValueChange={() => undefined}
        property={contact.properties[1]}
        value="ana@acme.test"
      />
    </form>,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Email: ana@acme.test' }))
  fireEvent.click(await screen.findByRole('button', { name: 'Save' }))

  expect(onSubmit).not.toHaveBeenCalled()
})

test('a searchable select opens with a search field', async () => {
  const { properties } = defineRecordProperties({
    properties: [
      {
        id: 'state',
        kind: 'select',
        label: 'State',
        options: [{ label: 'Bahia', value: 'BA' }],
        searchable: true,
      },
    ],
  })
  render(
    <RecordPropertyValue
      onValueChange={() => undefined}
      property={properties[0]}
      value="BA"
    />,
  )
  fireEvent.click(screen.getByRole('combobox', { name: 'State: Bahia' }))

  expect(await screen.findByRole('combobox', { name: 'Search' })).toBeDefined()
})

test('a searchable select creates an option from the searched text', async () => {
  const { properties } = defineRecordProperties({
    properties: [
      {
        id: 'company',
        kind: 'select',
        label: 'Company',
        options: [{ label: 'Acme', value: 'acme' }],
        searchable: true,
      },
    ],
  })
  const created: string[] = []
  render(
    <RecordPropertyValue
      labels={{ select: { create: 'New company' } }}
      onCreate={(search) => created.push(search)}
      onValueChange={() => undefined}
      property={properties[0]}
      value={null}
    />,
  )
  fireEvent.click(screen.getByRole('combobox', { name: 'Company' }))
  fireEvent.change(await screen.findByRole('combobox', { name: 'Search' }), {
    target: { value: 'Globex' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'New company' }))

  expect(created).toEqual(['Globex'])
})

test('a select shown as choices presses one option at a time', () => {
  const { properties } = defineRecordProperties({
    properties: [
      {
        display: 'choices',
        id: 'owner',
        kind: 'select',
        label: 'Owner',
        options: [
          { label: 'Mine', value: 'mine' },
          { label: 'Shared', value: 'shared' },
        ],
      },
    ],
  })
  const changes: unknown[] = []
  const choices = (props: { onValueChange?: (value: unknown) => void }) => (
    <RecordPropertyValue property={properties[0]} value="mine" {...props} />
  )
  const { rerender } = render(
    choices({ onValueChange: (value) => changes.push(value) }),
  )
  const mine = screen.getByRole('button', { name: 'Mine' })
  expect(screen.getByRole('group', { name: 'Owner' })).toBeDefined()
  expect(mine.getAttribute('aria-pressed')).toBe('true')

  fireEvent.click(mine)
  fireEvent.click(screen.getByRole('button', { name: 'Shared' }))
  expect(changes).toEqual(['shared'])

  rerender(choices({}))
  fireEvent.click(screen.getByRole('button', { name: 'Shared' }))
  expect(changes).toEqual(['shared'])
})

test('an email with multiple shows every address', () => {
  const { properties } = defineRecordProperties({
    properties: [
      { id: 'emails', kind: 'email', label: 'Email', multiple: true },
    ],
  })
  render(
    <RecordPropertyValue
      onValueChange={() => undefined}
      property={properties[0]}
      value={['ana@example.com', 'ana@home.example']}
    />,
  )
  const text = document.body.textContent
  expect(text).toContain('ana@example.com')
  expect(text).toContain('+1')
})

test.each([
  ['phone', '+5511955550187'],
  ['email', 'helena@example.com'],
] as const)(
  'a copyable %s has a copy button only with a value',
  (kind, value) => {
    const property = {
      copyable: true,
      id: kind,
      kind,
      label: 'Contact',
    } as const
    const filled = draw(
      <RecordPropertyValue property={property} value={value} />,
    )
    const empty = draw(<RecordPropertyValue property={property} value={null} />)

    expect(filled.getByRole('button', { name: 'Copy' })).toBeDefined()
    expect(empty.queryByRole('button', { name: 'Copy' })).toBeNull()
  },
)

test.each([
  ['example.com', 'https://example.com/'],
  ['http://example.com/a', 'http://example.com/a'],
  ['javascript:alert(1)', null],
  ['not an address', null],
])('the link of %s opens %s', (value, href) => {
  const view = draw(
    <RecordPropertyValue
      property={{ id: 'site', kind: 'text', label: 'Site', link: true }}
      value={value}
    />,
  )

  expect(view.queryByRole('link')?.getAttribute('href') ?? null).toBe(href)
})
