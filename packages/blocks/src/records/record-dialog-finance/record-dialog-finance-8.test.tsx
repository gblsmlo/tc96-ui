import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, waitFor } =
  await import('@testing-library/react')

const { RecordDialogFinance8 } = await import('./record-dialog-finance-8')

afterEach(cleanup)

const dialog = {
  categories: [
    { id: 'food', label: 'Food' },
    { id: 'home', label: 'Home' },
  ],
  currency: 'USD',
  freeCents: 10_000,
  onOpenChange: () => undefined,
  open: true,
}

function type(value: string) {
  const field = screen.getByRole('textbox', { name: 'How much was it?' })
  fireEvent.change(field, { target: { value } })
  fireEvent.blur(field)
}

const save = () =>
  screen.getByRole<HTMLButtonElement>('button', { name: /Save expense/ })

test.each([
  ['42.50', '$57.50 still free'],
  ['120', '$20.00 above what is free'],
])('an expense of %s is answered against what is free', (value, answer) => {
  render(<RecordDialogFinance8 {...dialog} onCreate={mock()} />)
  type(value)
  expect(screen.getByRole('status').textContent).toBe(answer)
})

test('it saves cents and the category, once both are answered', async () => {
  const onCreate = mock(() => true)
  render(<RecordDialogFinance8 {...dialog} onCreate={onCreate} />)
  type('42.50')
  expect(save().disabled).toBe(true)
  fireEvent.click(screen.getByRole('button', { name: 'Food' }))
  fireEvent.click(save())
  await waitFor(() =>
    expect(onCreate).toHaveBeenCalledWith({
      amountCents: 4250,
      categoryId: 'food',
      shared: false,
    }),
  )
})

test('a save that fails keeps the values and says so', async () => {
  render(
    <RecordDialogFinance8
      {...dialog}
      defaultValues={{ amountCents: 4250, categoryId: 'food' }}
      onCreate={() => Promise.reject(new Error('offline'))}
    />,
  )
  fireEvent.click(save())
  expect(await screen.findByText('Could not save the expense.')).toBeTruthy()
  expect(
    screen.getByRole('button', { name: 'Food' }).getAttribute('aria-pressed'),
  ).toBe('true')
})

test('only the part of the person leaves what is free in a shared expense', async () => {
  const onCreate = mock(() => true)
  render(
    <RecordDialogFinance8
      {...dialog}
      defaultValues={{ amountCents: 5000, categoryId: 'food' }}
      house={{
        people: [
          { id: 'ana', label: 'Ana', percent: 60 },
          { id: 'bia', label: 'Bia', percent: 40 },
        ],
        selfId: 'bia',
      }}
      onCreate={onCreate}
    />,
  )
  expect(screen.getByText('$50.00 still free')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'The house' }))
  expect(screen.getByText('$80.00 still free')).toBeTruthy()
  expect(screen.getByText('Ana pays $30.00 · Bia pays $20.00')).toBeTruthy()
  fireEvent.click(save())
  await waitFor(() =>
    expect(onCreate).toHaveBeenCalledWith({
      amountCents: 5000,
      categoryId: 'food',
      shared: true,
    }),
  )
})
