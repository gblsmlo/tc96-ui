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

  test('a plain icon has no frame and takes the color of the tone', () => {
    const { container } = render(
      <RecordGroupView
        schema={{ ...listSchema, icon: 'contract', iconVariant: 'plain' }}
        value={[{ ...invoice, tone: 'success' }]}
      />,
    )

    expect(container.querySelector('[data-slot=icon-frame]')).toBeNull()
    expect(
      container.querySelector<SVGElement>('[data-slot=record-group-item] svg')
        ?.style.color,
    ).toBe('var(--success-foreground)')
  })

  test.each([
    ['frame', 'size-6'],
    ['plain', 'size-4'],
  ] as const)(
    'with a %s icon, a checkbox and a spinner take the width of the icon',
    (iconVariant, size) => {
      const { container } = render(
        <RecordGroupView
          schema={{ ...listSchema, icon: 'contract', iconVariant }}
          value={[
            { ...invoice, checked: false },
            { ...invoice, id: 'sending', pending: true },
          ]}
        />,
      )

      expect(
        container.querySelector('[data-slot=checkbox]')?.parentElement
          ?.classList,
      ).toContain(size)
      expect(
        container.querySelector('[role=status]')?.parentElement?.classList,
      ).toContain(size)
    },
  )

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

  test('the badge of an item and of a field is a StatusBadge', () => {
    render(
      <>
        <RecordGroupView
          schema={listSchema}
          value={[{ ...invoice, badge: { label: 'Overdue', status: 'error' } }]}
        />
        <RecordGroupView
          schema={defineRecordGroup({
            display: 'fields',
            fields: [{ id: 'health', kind: 'badge', label: 'Health' }],
            title: 'Signature',
          })}
          value={{ health: { label: 'On track', status: 'success' } }}
        />
      </>,
    )

    expect(screen.getByText('Overdue').dataset.status).toBe('error')
    expect(screen.getByText('On track').dataset.status).toBe('success')
  })

  test.each(['download', 'edit', 'pay', 'remove'])(
    'the %s icon needs no icons prop',
    (icon) => {
      const onItemAction = mock()
      render(
        <RecordGroupView
          onItemAction={onItemAction}
          schema={defineRecordGroup({
            actions: [{ icon, id: 'run', label: 'Run' }],
            display: 'list',
            title: 'Records',
          })}
          value={[invoice]}
        />,
      )
      fireEvent.click(screen.getByRole('button', { name: 'Run: Invoice 118' }))

      expect(onItemAction).toHaveBeenCalledWith('invoice', 'run')
    },
  )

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
        valueIcon: 'bell',
      },
      {
        id: 'repeat',
        kind: 'select',
        label: 'Repeat',
        options: [{ label: 'Does not repeat', value: 'none' }],
        valueIcon: 'loop',
      },
    ],
    title: 'Signature',
  })
  render(
    <RecordGroupView
      icons={{
        bell: () => <svg data-testid="bell" />,
        loop: () => <svg data-testid="loop" />,
      }}
      locale="en-US"
      onValueChange={() => undefined}
      schema={schema}
      timeZone="UTC"
      value={{
        createdAt: '2026-11-23T01:34:00.000Z',
        reminders: ['10', '30'],
        repeat: 'none',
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
  expect(screen.queryByTestId('bell')).not.toBeNull()
  expect(screen.queryByTestId('loop')).not.toBeNull()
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

describe('list rows with a state', () => {
  test('the checkbox reports the item and strikes the checked one', () => {
    const onItemCheckedChange = mock()
    render(
      <RecordGroupView
        onItemCheckedChange={onItemCheckedChange}
        onItemOpen={() => undefined}
        schema={listSchema}
        value={[
          { ...invoice, checked: false },
          { checkDisabled: true, checked: true, id: 'paid', title: 'Paid' },
        ]}
      />,
    )
    const open = screen.getByRole('checkbox', { name: 'Complete: Invoice 118' })
    const done = screen.getByRole('checkbox', { name: 'Complete: Paid' })
    fireEvent.click(open)

    expect(onItemCheckedChange).toHaveBeenCalledTimes(1)
    expect(onItemCheckedChange).toHaveBeenCalledWith('invoice', true)
    expect(done.getAttribute('aria-disabled')).toBe('true')
    expect(screen.getByText('Paid').className).toContain('line-through')
    expect(screen.getByText('Invoice 118').className).not.toContain(
      'line-through',
    )
  })

  test('a pending item locks its actions', () => {
    render(
      <RecordGroupView
        onItemAction={() => undefined}
        schema={actionsSchema}
        value={[{ ...invoice, pending: true }]}
      />,
    )

    expect(
      screen
        .getByRole('button', { name: 'Actions: Invoice 118' })
        .hasAttribute('disabled'),
    ).toBe(true)
  })

  test('sections hold their items after the loose ones, and an empty one is left out', () => {
    render(
      <RecordGroupView
        schema={{
          ...listSchema,
          sections: [
            { id: 'parties', label: 'Parties' },
            { id: 'appeals', label: 'Appeals' },
          ],
        }}
        value={[
          { id: 'ada', section: 'parties', title: 'Ada' },
          invoice,
          { id: 'acme', section: 'parties', title: 'Acme' },
        ]}
      />,
    )

    expect(
      screen
        .getAllByRole('heading', { level: 3 })
        .map(({ textContent }) => textContent),
    ).toEqual(['Parties2'])
    expect(
      [
        ...document.querySelectorAll('[data-slot="record-group-item-title"]'),
      ].map(({ textContent }) => textContent),
    ).toEqual(['Invoice 118', 'Ada', 'Acme'])
  })

  test('a section that does not fold shows its items with no button in its title', () => {
    render(
      <RecordGroupView
        schema={{
          ...listSchema,
          sections: [{ collapsible: false, id: 'parties', label: 'Parties' }],
        }}
        value={[{ id: 'ada', section: 'parties', title: 'Ada' }]}
      />,
    )

    expect(
      screen.queryByRole('heading', { level: 3, name: /Parties/ }),
    ).not.toBeNull()
    expect(screen.queryByRole('button', { name: /Parties/ })).toBeNull()
    expect(screen.queryByText('Ada')).not.toBeNull()
  })

  test('a section with no count shows only its title', () => {
    render(
      <RecordGroupView
        schema={{
          ...listSchema,
          sections: [{ count: false, id: 'parties', label: 'Parties' }],
        }}
        value={[{ id: 'ada', section: 'parties', title: 'Ada' }]}
      />,
    )

    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe(
      'Parties',
    )
  })

  test('the footer follows the items', () => {
    render(
      <RecordGroupView
        footer={<button type="button">Load more</button>}
        schema={listSchema}
        value={[invoice]}
      />,
    )

    expect(screen.queryByRole('button', { name: 'Load more' })).not.toBeNull()
  })
})

test('a slot field shows its content, in a row or alone, and none without it', () => {
  const schema = defineRecordGroup({
    display: 'fields',
    fields: [
      { id: 'number', kind: 'slot', label: 'Number' },
      { id: 'warning', kind: 'slot' },
      { id: 'court', kind: 'slot', label: 'Court' },
    ],
    title: 'Case',
  })
  render(
    <RecordGroupView
      schema={schema}
      slots={{ number: <b>0005000</b>, warning: <p>Not found</p> }}
      value={{}}
    />,
  )

  expect(screen.queryByText('0005000')).not.toBeNull()
  expect(
    screen.getByText('Not found').closest('[data-slot="record-group-slot"]'),
  ).not.toBeNull()
  expect(screen.queryByText('Court')).toBeNull()
})

test.each([
  ['the given total', { count: 120 }, '120'],
  ['no count', { count: false as const }, ''],
  ['no count for a failed list', { error: 'Could not load', value: [] }, ''],
])('the title takes %s', (_, props, count) => {
  render(<RecordGroupView schema={listSchema} value={[invoice]} {...props} />)

  expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(
    `Records${count}`,
  )
})

test('an item names its controls with actionsName', () => {
  render(
    <RecordGroupView
      onItemAction={() => undefined}
      schema={actionsSchema}
      value={[{ ...invoice, actionsName: 'Invoice 118, October' }]}
    />,
  )

  expect(
    screen.queryByRole('button', { name: 'Actions: Invoice 118, October' }),
  ).not.toBeNull()
})

describe('sub-items', () => {
  const adSet = {
    badge: { label: 'Active', status: 'run' },
    id: 'retirees',
    items: [{ id: 'video', title: 'Video ad' }],
    text: 'Since Nov 3',
    title: 'Retirees',
  } as const

  test('an item with items folds them, and only a sub-item opens', () => {
    const onItemOpen = mock()
    render(
      <RecordGroupView
        onItemOpen={onItemOpen}
        schema={listSchema}
        value={[adSet]}
      />,
    )
    expect(screen.queryByRole('button', { name: 'Video ad' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Retirees' }))
    expect(onItemOpen).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Video ad' }))
    expect(onItemOpen).toHaveBeenCalledWith('video')
  })

  test('the badge comes before the text', () => {
    const { container } = render(
      <RecordGroupView schema={listSchema} value={[adSet]} />,
    )

    expect(
      container.querySelector('[data-slot="record-group-item-meta"]')
        ?.textContent,
    ).toBe('ActiveSince Nov 3')
  })

  test('an item with no sub-item says so', () => {
    render(
      <RecordGroupView
        labels={{ itemEmpty: 'No ads yet' }}
        schema={listSchema}
        value={[{ ...adSet, items: [] }]}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Retirees' }))

    expect(screen.queryByText('No ads yet')).not.toBeNull()
  })
})
