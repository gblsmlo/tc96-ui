import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { act, cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { fittedProperties, offersEntryState, offersPaymentState } =
  await import('../shared/record-properties/fitted-properties')
const { RecordSingleFinance1, recordSingleFinance1Schemas } =
  await import('./record-single-finance-1')
const { RecordSingleFinance2, recordSingleFinance2Schemas } =
  await import('./record-single-finance-2')
const { RecordSingleFinance3 } = await import('./record-single-finance-3')

afterEach(cleanup)

const entry = {
  account: null,
  amount: 85000,
  category: null,
  costCenter: null,
  counterpartAccount: null,
  discount: null,
  discountReason: null,
  dueOn: '2026-11-10',
  feeType: null,
  kind: 'fee',
  owner: null,
  paidAmount: null,
  paidDifference: null,
  status: 'open',
} as const

const optionsOf = (
  schema: { readonly properties: readonly { readonly id: string }[] },
  status: string,
  offers: (state: string, current: unknown) => boolean,
) => {
  const { properties } = fittedProperties(
    schema as never,
    { status },
    { offers },
  ) as {
    properties: readonly {
      id: string
      options?: readonly { value: string }[]
    }[]
  }
  return properties
    .find(({ id }) => id === 'status')
    ?.options?.map(({ value }) => value)
}

test('an overdue entry is shown as such, and overdue is never offered', () => {
  const { properties } = recordSingleFinance1Schemas

  expect(optionsOf(properties, 'open', offersEntryState)).toEqual([
    'open',
    'settled',
    'renegotiated',
    'canceled',
  ])
  expect(optionsOf(properties, 'overdue', offersEntryState)).toEqual([
    'overdue',
    'settled',
    'renegotiated',
    'canceled',
  ])
})

test('a failed payment is shown as such, and failed is never offered', () => {
  const { properties } = recordSingleFinance2Schemas

  expect(optionsOf(properties, 'settled', offersPaymentState)).toEqual([
    'settled',
    'pending',
    'refunded',
  ])
  expect(optionsOf(properties, 'failed', offersPaymentState)).toEqual([
    'settled',
    'pending',
    'refunded',
    'failed',
  ])
})

test('an entry shows its fee type and its counterpart account only when it has them', () => {
  const { rerender } = render(
    <RecordSingleFinance1 properties={entry} title="Fees" />,
  )
  expect(screen.queryByText('Fee type')).toBeNull()
  expect(screen.queryByText('Counterpart account')).toBeNull()

  rerender(
    <RecordSingleFinance1
      properties={{ ...entry, feeType: 'contractual' }}
      title="Fees"
    />,
  )
  expect(screen.getByText('Fee type')).toBeTruthy()

  rerender(
    <RecordSingleFinance1
      properties={{ ...entry, counterpartAccount: 'savings', kind: 'transfer' }}
      propertyOptions={{
        counterpartAccount: [{ label: 'Savings', value: 'savings' }],
      }}
      title="Reserve"
    />,
  )
  expect(screen.getByText('Counterpart account')).toBeTruthy()
})

test('an entry shows why it has a discount and what was paid only when it has them', () => {
  const { rerender } = render(
    <RecordSingleFinance1 properties={entry} title="Fees" />,
  )
  for (const label of ['Discount reason', 'Amount paid', 'Difference'])
    expect(screen.queryByText(label)).toBeNull()

  rerender(
    <RecordSingleFinance1
      properties={{
        ...entry,
        discount: 5000,
        discountReason: 'Early payment',
        paidAmount: 70000,
        paidDifference: -10000,
      }}
      title="Fees"
    />,
  )
  for (const label of ['Discount', 'Amount paid', 'Difference'])
    expect(screen.getByText(label)).toBeTruthy()
  expect(screen.getByText('Early payment')).toBeTruthy()
})

test('an entry without a discount takes the first one, and gives it up', () => {
  const onPropertiesChange = mock()
  const page = { onPropertiesChange, properties: entry, title: 'Fees' }
  const { rerender } = render(<RecordSingleFinance1 {...page} />)
  const field = () => screen.getByRole('textbox', { name: /^Discount/ })
  const type = (value: string) => {
    act(() => field().focus())
    fireEvent.change(field(), { target: { value } })
    act(() => field().blur())
  }

  type('50')
  expect(onPropertiesChange.mock.lastCall?.[1]).toEqual({ id: 'discount' })
  const { discount } = onPropertiesChange.mock.lastCall?.[0] ?? {}
  expect(discount).toBeGreaterThan(0)

  rerender(
    <RecordSingleFinance1 {...page} properties={{ ...entry, discount }} />,
  )
  type('')
  expect(onPropertiesChange.mock.lastCall?.[0].discount).toBeNull()

  rerender(
    <RecordSingleFinance1 {...page} propertyAccess={{ discount: 'hidden' }} />,
  )
  expect(screen.queryByText('Discount')).toBeNull()
})

test('the category and the cost center can be left empty', () => {
  const { properties } = recordSingleFinance1Schemas.properties
  const allowsEmpty = (id: string) =>
    properties.some(
      (property) =>
        property.id === id && 'allowEmpty' in property && property.allowEmpty,
    )
  expect(allowsEmpty('category')).toBe(true)
  expect(allowsEmpty('costCenter')).toBe(true)
})

const openGroup = (name: RegExp) =>
  fireEvent.click(screen.getByRole('button', { name }))

test('the contract is the last row of the charge, and shows without one', () => {
  const contract = { href: '/contracts/31', title: 'Contract 31' }
  const { rerender } = render(<RecordSingleFinance1 title="Transfer" />)
  expect(screen.queryByText('Charge and contract')).toBeNull()

  rerender(<RecordSingleFinance1 contract={contract} title="Fees" />)
  openGroup(/Charge and contract/)
  expect(
    screen.getByRole('link', { name: 'Contract 31' }).getAttribute('href'),
  ).toBe('/contracts/31')

  rerender(
    <RecordSingleFinance1
      contract={contract}
      groups={{
        charge: {
          lastContact: 'By phone',
          status: { label: 'Active', status: 'run' },
        },
      }}
      title="Fees"
    />,
  )
  const rows = [...document.querySelectorAll('[data-slot=record-group-row]')]
  expect(rows.at(-1)?.textContent).toBe('ContractContract 31')
  expect(rows.length).toBeGreaterThan(1)
})

test('every group of a finance page is closed at first', () => {
  const list = [{ id: 'one', title: 'One' }]
  const closed = (count: number) => {
    const groups = screen
      .getAllByRole('button')
      .filter((button) => button.hasAttribute('aria-expanded'))
      .filter((button) => !button.hasAttribute('aria-haspopup'))
    expect(groups.length).toBeGreaterThanOrEqual(count)
    for (const group of groups)
      expect(group.getAttribute('aria-expanded')).toBe('false')
    cleanup()
  }

  render(
    <RecordSingleFinance1
      contract={{ title: 'Contract 31' }}
      groups={{
        case: list,
        client: list,
        documents: list,
        expected: list,
        installments: list,
      }}
      title="Fees"
    />,
  )
  closed(7)
  render(
    <RecordSingleFinance2
      groups={{
        client: list,
        documents: list,
        refund: { reason: 'Paid twice' },
        transaction: { id: 'txn' },
      }}
      title="Payment"
    />,
  )
  closed(5)
  render(
    <RecordSingleFinance3
      groups={{ cases: list, documents: list, movements: list }}
      title="Client money"
    />,
  )
  closed(4)
})

test('only the groups the app lists have an add button', () => {
  const onAdd = mock()
  const { rerender } = render(
    <RecordSingleFinance1
      groups={{ documents: [] }}
      onAdd={onAdd}
      title="Fees"
    />,
  )
  const adds = () =>
    ['Choose a client', 'Choose a case or lawsuit', 'New document'].filter(
      (name) => screen.queryByRole('button', { name }),
    )
  expect(adds()).toHaveLength(3)

  rerender(
    <RecordSingleFinance1
      addableGroups={['documents']}
      groups={{ documents: [] }}
      onAdd={onAdd}
      title="Fees"
    />,
  )
  expect(adds()).toEqual(['New document'])
})

test('an entry locks and hides its properties one by one', () => {
  const page = {
    onPropertiesChange: mock(),
    properties: entry,
    title: 'Court release',
  }
  const controls = (label: string) =>
    screen
      .queryAllByRole('button')
      .concat(
        screen.queryAllByRole('combobox'),
        screen.queryAllByRole('textbox'),
      )
      .filter((control) => control.getAttribute('aria-label')?.includes(label))
  const { rerender } = render(<RecordSingleFinance1 {...page} />)
  expect(controls('Amount')).not.toHaveLength(0)
  expect(controls('Payment due')).not.toHaveLength(0)
  expect(screen.getByText('Cost center')).toBeTruthy()

  rerender(
    <RecordSingleFinance1
      {...page}
      propertyAccess={{
        amount: 'readOnly',
        category: 'hidden',
        costCenter: 'hidden',
      }}
    />,
  )
  expect(controls('Amount')).toHaveLength(0)
  expect(controls('Payment due')).not.toHaveLength(0)
  expect(screen.queryByText('Category')).toBeNull()
  expect(screen.queryByText('Cost center')).toBeNull()
})

test('the title is a field only with a callback, and Enter commits it', () => {
  const onTitleChange = mock()
  const { rerender } = render(<RecordSingleFinance1 title="Fees" />)
  expect(screen.queryByRole('textbox', { name: 'Title' })).toBeNull()

  rerender(<RecordSingleFinance1 onTitleChange={onTitleChange} title="Fees" />)
  const field = screen.getByRole('textbox', { name: 'Title' })
  act(() => field.focus())
  fireEvent.change(field, { target: { value: 'October fees' } })
  fireEvent.keyDown(field, { key: 'Enter' })
  expect(onTitleChange).toHaveBeenCalledWith('October fees')
})

test('a document and an installment have the commands they list', async () => {
  const onItemAction = mock()
  render(
    <RecordSingleFinance1
      groups={{
        documents: [
          { actions: ['download', 'delete'], id: 'proof', title: 'Proof.pdf' },
        ],
        installments: [
          {
            actions: ['settle', 'contact'],
            id: 'first',
            title: 'Installment 1 of 2',
          },
        ],
      }}
      onItemAction={onItemAction}
      onItemOpen={mock()}
      title="Fees"
    />,
  )
  openGroup(/Documents/)
  fireEvent.click(screen.getByRole('button', { name: 'Actions: Proof.pdf' }))
  expect(screen.queryByRole('menuitem', { name: 'Rename' })).toBeNull()
  fireEvent.click(await screen.findByRole('menuitem', { name: 'Delete' }))
  expect(onItemAction).toHaveBeenCalledWith(
    'documents',
    'proof',
    'delete',
    undefined,
  )

  fireEvent.click(screen.getByRole('button', { name: /Installments/ }))
  fireEvent.click(
    screen.getByRole('button', { name: 'Actions: Installment 1 of 2' }),
  )
  fireEvent.click(
    await screen.findByRole('menuitem', { name: 'Record payment' }),
  )
  expect(onItemAction).toHaveBeenCalledWith(
    'installments',
    'first',
    'settle',
    undefined,
  )
})

test('an entry without documents to show has no group for them', () => {
  render(<RecordSingleFinance1 title="Fees" />)
  expect(screen.queryByText('Documents')).toBeNull()
})

test('the fees that depend on the case show only when the entry has them', () => {
  const { rerender } = render(<RecordSingleFinance1 title="Fees" />)
  expect(screen.queryByText('Expected fees')).toBeNull()

  rerender(
    <RecordSingleFinance1
      groups={{ expected: [{ id: 'success', title: 'Success fee' }] }}
      title="Fees"
    />,
  )
  expect(screen.getByText('Expected fees')).toBeTruthy()
  openGroup(/Expected fees/)
  expect(screen.getByText('Success fee')).toBeTruthy()
})

test('an entry shows its installments and its charge only when it has them', () => {
  const { rerender } = render(<RecordSingleFinance1 title="Rent" />)
  expect(screen.queryByText('Installments')).toBeNull()
  expect(screen.queryByText('Charge and contract')).toBeNull()

  rerender(
    <RecordSingleFinance1
      groups={{
        charge: { status: { label: 'Active', status: 'run' } },
        installments: [{ id: 'first', title: 'Installment 1 of 2' }],
      }}
      title="Fees"
    />,
  )
  expect(screen.queryByText('Installment 1 of 2')).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: /Installments/ }))
  expect(screen.getByText('Installment 1 of 2')).toBeTruthy()
  openGroup(/Charge and contract/)
  expect(screen.getByText('Active')).toBeTruthy()
  expect(screen.queryByText('Last contact')).toBeNull()
  expect(screen.queryByText('Contract')).toBeNull()
})

test('a payment shows its refund only when there is one', () => {
  const { rerender } = render(<RecordSingleFinance2 title="Payment 301" />)
  expect(screen.queryByText('Refund')).toBeNull()

  rerender(
    <RecordSingleFinance2
      groups={{ refund: { amount: 85000, reason: 'Paid twice' } }}
      title="Payment 301"
    />,
  )
  openGroup(/Refund/)
  expect(screen.getByText('Paid twice')).toBeTruthy()
})

test('the client money page adds each kind of movement', async () => {
  const onAdd = mock()
  render(<RecordSingleFinance3 onAdd={onAdd} title="Helena Siqueira" />)

  fireEvent.click(screen.getByRole('button', { name: 'New movement' }))
  fireEvent.click(
    await screen.findByRole('menuitem', { name: 'Payout to client' }),
  )
  expect(onAdd).toHaveBeenCalledWith('movements', 'transfer')
})

test('the client money page has where to pay the client in the properties', () => {
  render(
    <RecordSingleFinance3
      properties={{
        account: '0000 / 00000-0',
        bank: 'Example Bank',
        beneficiary: 'Ana Souza',
        owner: null,
        pixKey: 'ana@example.com',
        tags: [],
      }}
      title="Helena Siqueira"
    />,
  )
  const properties = screen.getByRole('group', { name: 'Properties' })
  const values = [
    'Ana Souza',
    'ana@example.com',
    'Example Bank',
    '0000 / 00000-0',
  ]
  for (const value of values) expect(properties.textContent).toContain(value)
})

test('every finance page has its free text, read-only without a callback', () => {
  const defaultValue = [{ children: [{ text: 'Paid in cash' }], type: 'p' }]
  for (const Page of [
    RecordSingleFinance1,
    RecordSingleFinance2,
    RecordSingleFinance3,
  ]) {
    render(<Page notes={{ defaultValue }} title="Fees" />)
    expect(screen.getByLabelText('Notes').textContent).toContain('Paid in cash')
    expect(screen.queryByRole('textbox', { name: 'Notes' })).toBeNull()
    cleanup()

    render(<Page notes={{ onValueChange: mock() }} title="Fees" />)
    expect(screen.getByRole('textbox', { name: 'Notes' })).toBeTruthy()
    cleanup()
  }
})
