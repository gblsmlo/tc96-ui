import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { act, cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { fittedProperties, offersEntryState, offersPaymentState } =
  await import('./shared/fitted-properties')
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

test('an entry shows its discount and what was paid only when it has them', () => {
  const { rerender } = render(
    <RecordSingleFinance1 properties={entry} title="Fees" />,
  )
  for (const label of ['Discount', 'Amount paid', 'Difference'])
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

test('a document and an installment have the commands they list, and a movement is never a button', async () => {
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
        movements: [{ id: 'paid', title: 'Paid to Main account' }],
      }}
      onItemAction={onItemAction}
      onItemOpen={mock()}
      title="Fees"
    />,
  )
  for (const name of [/Documents/, /Movements/])
    fireEvent.click(screen.getByRole('button', { name }))

  expect(screen.getByText('Paid to Main account')).toBeTruthy()
  expect(
    screen.queryByRole('button', { name: 'Paid to Main account' }),
  ).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Actions: Proof.pdf' }))
  expect(screen.queryByRole('menuitem', { name: 'Rename' })).toBeNull()
  fireEvent.click(await screen.findByRole('menuitem', { name: 'Delete' }))
  expect(onItemAction).toHaveBeenCalledWith('documents', 'proof', 'delete')

  fireEvent.click(screen.getByRole('button', { name: /Installments/ }))
  fireEvent.click(
    screen.getByRole('button', { name: 'Actions: Installment 1 of 2' }),
  )
  fireEvent.click(
    await screen.findByRole('menuitem', { name: 'Record payment' }),
  )
  expect(onItemAction).toHaveBeenCalledWith('installments', 'first', 'settle')
})

test('an entry without documents to show has no group for them', () => {
  render(<RecordSingleFinance1 title="Fees" />)
  expect(screen.queryByText('Documents')).toBeNull()
})

test('an entry shows its installments and its charge only when it has them', () => {
  const { rerender } = render(<RecordSingleFinance1 title="Rent" />)
  expect(screen.queryByText('Installments')).toBeNull()
  expect(screen.queryByText('Charge')).toBeNull()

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
  expect(screen.getByText('Charge')).toBeTruthy()
  expect(screen.queryByText('Last contact')).toBeNull()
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
  expect(screen.getByText('Refund')).toBeTruthy()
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
