import { afterEach, describe, expect, mock, test } from 'bun:test'
import { defineRecordGroup } from '../../lib/record-group-schema'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { RecordGroupView } = await import('./record-group-view')

afterEach(cleanup)

const listSchema = defineRecordGroup({ display: 'list', title: 'Records' })

const actionsSchema = defineRecordGroup({
  actions: [
    { destructive: true, id: 'unlink', label: 'Unlink' },
    { id: 'edit', label: 'Edit' },
  ],
  display: 'list',
  title: 'Records',
})

const invoice = { id: 'invoice', title: 'Invoice 118' }
const linkedInvoice = { ...invoice, href: '#invoice-118' }

const menuEntries = async (name: string) => {
  fireEvent.click(screen.getByRole('button', { name }))
  const menu = await screen.findByRole('menu')

  return [
    ...menu.querySelectorAll('[role="menuitem"], [role="separator"]'),
  ].map((entry) => entry.textContent || 'separator')
}

describe('header', () => {
  test('add and view all call their handlers', () => {
    const onAdd = mock()
    const onViewAll = mock()
    render(
      <RecordGroupView
        onAdd={onAdd}
        onViewAll={onViewAll}
        schema={listSchema}
        value={[invoice]}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Add' }))
    fireEvent.click(screen.getByRole('button', { name: 'View all' }))

    expect(onAdd).toHaveBeenCalledTimes(1)
    expect(onViewAll).toHaveBeenCalledTimes(1)
  })

  test('view all, the filter and add keep their order after the title', () => {
    render(
      <RecordGroupView
        onAdd={() => undefined}
        onViewAll={() => undefined}
        schema={{
          ...listSchema,
          sortOptions: [{ label: 'Closest', value: 'closest' }],
        }}
        value={[invoice]}
      />,
    )

    expect(
      screen
        .getAllByRole('button')
        .map(
          (button) => button.getAttribute('aria-label') ?? button.textContent,
        ),
    ).toEqual(['Records1', 'View all', 'Filter', 'Add'])
  })

  test('without handlers there is no add or view all', () => {
    render(<RecordGroupView schema={listSchema} value={[invoice]} />)

    expect(screen.queryByRole('button', { name: 'Add' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'View all' })).toBeNull()
  })
})

describe('empty text', () => {
  test('says nothing matches while a filter is active', () => {
    render(
      <RecordGroupView
        filterValues={{ type: ['contract'] }}
        open
        schema={listSchema}
        value={[]}
      />,
    )

    expect(screen.queryByText('Nothing matches the filters')).not.toBeNull()
  })

  test('says it is empty without a filter', () => {
    render(<RecordGroupView open schema={listSchema} value={[]} />)

    expect(screen.queryByText('Nothing here yet')).not.toBeNull()
  })
})

describe('list items', () => {
  test('an item with no link opens as a button', () => {
    const onItemOpen = mock()
    render(
      <RecordGroupView
        onItemOpen={onItemOpen}
        schema={listSchema}
        value={[invoice]}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Invoice 118' }))

    expect(onItemOpen).toHaveBeenCalledWith('invoice')
  })

  test('with actions, the title still opens the item', () => {
    const onItemOpen = mock()
    render(
      <RecordGroupView
        onItemAction={() => undefined}
        onItemOpen={onItemOpen}
        schema={actionsSchema}
        value={[invoice]}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Invoice 118' }))

    expect(onItemOpen).toHaveBeenCalledWith('invoice')
  })

  test.each([
    ['without actions', undefined],
    ['with actions', () => undefined],
  ])('%s, renderLink draws the link', (_, onItemAction) => {
    render(
      <RecordGroupView
        onItemAction={onItemAction}
        renderLink={(href) => <a data-router="" href={`/app/${href}`} />}
        schema={actionsSchema}
        value={[linkedInvoice]}
      />,
    )

    expect(
      screen.getByRole('link', { name: 'Invoice 118' }).getAttribute('href'),
    ).toBe('/app/#invoice-118')
  })

  test('without a handler there is no action menu', () => {
    render(<RecordGroupView schema={actionsSchema} value={[linkedInvoice]} />)

    expect(screen.queryByRole('link', { name: 'Invoice 118' })).not.toBeNull()
    expect(screen.queryByRole('button', { name: /^Actions:/ })).toBeNull()
  })

  test('the action menu sits outside the title link', () => {
    render(
      <RecordGroupView
        onItemAction={() => undefined}
        schema={actionsSchema}
        value={[linkedInvoice]}
      />,
    )

    expect(
      screen
        .getByRole('link', { name: 'Invoice 118' })
        .contains(screen.getByRole('button', { name: 'Actions: Invoice 118' })),
    ).toBe(false)
  })

  test('the destructive action comes last, after a separator', async () => {
    render(
      <RecordGroupView
        onItemAction={() => undefined}
        schema={actionsSchema}
        value={[invoice]}
      />,
    )

    expect(await menuEntries('Actions: Invoice 118')).toEqual([
      'Edit',
      'separator',
      'Unlink',
    ])
  })

  test('the menu lists only the actions of the item', async () => {
    render(
      <RecordGroupView
        onItemAction={() => undefined}
        schema={actionsSchema}
        value={[{ ...invoice, actions: ['edit'] }]}
      />,
    )

    expect(await menuEntries('Actions: Invoice 118')).toEqual(['Edit'])
  })
})

test.each([
  ['list', listSchema],
  [
    'metrics',
    defineRecordGroup({
      display: 'metrics',
      metrics: [{ id: 'paid', label: 'Paid' }],
      title: 'Indicators',
    }),
  ],
] as const)(
  'a %s with no value yet loads with placeholder rows',
  (_, schema) => {
    const { container } = render(<RecordGroupView loading schema={schema} />)

    expect(
      container.querySelectorAll('[data-slot="record-group-loading-row"]'),
    ).toHaveLength(3)
  },
)

test('fields show the schedule, the read-only date time and the count label', () => {
  const schema = defineRecordGroup({
    display: 'fields',
    fields: [
      { id: 'signing', kind: 'schedule', label: 'Signing' },
      { id: 'createdAt', kind: 'dateTime', label: 'Created' },
      {
        countLabel: { one: '{count} reminder', other: '{count} reminders' },
        display: 'count',
        id: 'reminders',
        kind: 'tags',
        label: 'Reminders',
        options: [
          { label: '10 minutes before', value: '10' },
          { label: '30 minutes before', value: '30' },
        ],
      },
    ],
    title: 'Signature',
  })
  render(
    <RecordGroupView
      locale="en-US"
      onValueChange={() => undefined}
      schema={schema}
      timeZone="UTC"
      value={{
        createdAt: '2026-11-23T01:34:00.000Z',
        reminders: ['10', '30'],
        signing: { day: '2026-11-30', endTime: '01:00', startTime: '00:00' },
      }}
    />,
  )

  expect(
    screen.queryByRole('button', { name: /^Signing: .+ · 00:00 – 01:00$/ }),
  ).not.toBeNull()
  expect(screen.queryByText(/^11\/23\/2026, 1:34/)).not.toBeNull()
  expect(screen.queryByRole('button', { name: /^Created/ })).toBeNull()
  expect(screen.queryByRole('textbox')).toBeNull()
  expect(screen.queryByText('2 reminders')).not.toBeNull()
})

describe('contact, amount and switch fields', () => {
  const feesSchema = defineRecordGroup({
    display: 'fields',
    fields: [
      { currency: 'USD', id: 'fee', kind: 'money', label: 'Fee' },
      { id: 'hours', kind: 'number', label: 'Hours' },
      { id: 'recurring', kind: 'toggle', label: 'Recurring' },
      { id: 'phone', kind: 'phone', label: 'Phone' },
      { id: 'email', kind: 'email', label: 'Email' },
    ],
    title: 'Fees',
  })
  const fees = {
    email: 'ana@acme.test',
    fee: 125_000,
    hours: 12,
    phone: '+5511987654321',
    recurring: false,
  }

  test('each shows its value', () => {
    render(<RecordGroupView open schema={feesSchema} value={fees} />)

    for (const text of [
      '$1,250.00',
      '12',
      '+55 11 98765 4321',
      'ana@acme.test',
    ])
      expect(screen.getByText(text)).toBeDefined()
  })

  test('a change gives the whole value and names the field', () => {
    const onValueChange = mock()
    render(
      <RecordGroupView
        onValueChange={onValueChange}
        open
        schema={feesSchema}
        value={fees}
      />,
    )
    fireEvent.click(screen.getByRole('switch', { name: 'Recurring' }))

    expect(onValueChange).toHaveBeenCalledWith(
      { ...fees, recurring: true },
      { id: 'recurring' },
    )
  })
})

test('a multiline text keeps its line breaks and takes no edit', () => {
  render(
    <RecordGroupView
      onValueChange={() => undefined}
      open
      schema={defineRecordGroup({
        display: 'fields',
        fields: [{ id: 'body', kind: 'text', label: 'Body', multiline: true }],
        title: 'Publication',
      })}
      value={{ body: 'First line\nSecond line' }}
    />,
  )

  expect(screen.getByRole('definition').textContent).toBe(
    'First line\nSecond line',
  )
  expect(screen.queryByRole('textbox')).toBeNull()
})
