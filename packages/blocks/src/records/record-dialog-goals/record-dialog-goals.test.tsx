import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, waitFor } =
  await import('@testing-library/react')

const { RecordDialogGoals1 } = await import('./record-dialog-goals-1')
const { RecordDialogGoals2 } = await import('./record-dialog-goals-2')

afterEach(cleanup)

const dialog = {
  currency: 'USD',
  onOpenChange: () => undefined,
  open: true,
  today: '2026-12-26',
}

test('the date answers with the month, against the money free and what is saved', () => {
  render(
    <RecordDialogGoals1
      {...dialog}
      defaultValues={{
        endsOn: '2027-06-10',
        targetCents: 70_000,
        name: 'Trip',
      }}
      freeCents={8000}
      onCreate={mock()}
      savedCents={10_000}
    />,
  )
  expect(screen.getByText('$100 a month, for 6 months')).toBeTruthy()
  expect(
    screen.getByText('It is $20 above the $80 usually free in a month.'),
  ).toBeTruthy()
})

test('the answer waits for the cost and the date', () => {
  render(
    <RecordDialogGoals1
      {...dialog}
      defaultValues={{ name: 'Trip', targetCents: 60_000 }}
      onCreate={mock()}
    />,
  )
  expect(screen.queryByRole('region', { name: 'What it takes' })).toBeNull()
})

const goals = [
  { id: 'trip', label: 'Trip', monthlyCents: 10_000, remainingCents: 50_000 },
  { id: 'bike', label: 'Bike', monthlyCents: 10_000, remainingCents: 20_000 },
]

const share = (label: string, value: string) => {
  const field = screen.getByRole('textbox', { name: label })
  fireEvent.change(field, { target: { value } })
  fireEvent.blur(field)
}

test('what no goal takes stays as the cushion', async () => {
  const onCreate = mock()
  render(
    <RecordDialogGoals2
      {...dialog}
      defaultValues={{ amountCents: 40_000 }}
      goals={goals}
      onCreate={onCreate}
    />,
  )
  share('Trip', '150')
  fireEvent.click(screen.getByRole('button', { name: /Put it aside/ }))
  await waitFor(() =>
    expect(onCreate).toHaveBeenCalledWith({
      amountCents: 40_000,
      cushionCents: 25_000,
      shares: [{ cents: 15_000, goalId: 'trip' }],
    }),
  )
})

test('parts above the amount cannot be saved', () => {
  render(
    <RecordDialogGoals2
      {...dialog}
      defaultValues={{ amountCents: 10_000 }}
      goals={goals}
      onCreate={mock()}
    />,
  )
  share('Trip', '150')
  expect(screen.getByText('The parts are $50 above the amount.')).toBeTruthy()
  const submit = screen.getByRole('button', { name: /Put it aside/ })
  expect(
    submit.hasAttribute('disabled') || submit.ariaDisabled === 'true',
  ).toBe(true)
})
