import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, waitFor } =
  await import('@testing-library/react')

const { RecordDialogFinance9 } = await import('./record-dialog-finance-9')

afterEach(cleanup)

const dialog = {
  currency: 'USD',
  onOpenChange: () => undefined,
  open: true,
  people: [
    { id: 'ana', label: 'Ana' },
    { id: 'bia', label: 'Bia' },
  ],
}

function type(name: string, value: string) {
  const field = screen.getByRole('textbox', { name })
  fireEvent.change(field, { target: { value } })
  fireEvent.blur(field)
}

const parts = () =>
  screen.queryAllByRole('listitem').map((item) => item.textContent)

const save = () =>
  screen.getByRole<HTMLButtonElement>('button', { name: /Save agreement/ })

test('the incomes decide the parts and stay out of what is saved', async () => {
  const onSave = mock(() => undefined)
  render(<RecordDialogFinance9 {...dialog} onSave={onSave} />)
  expect(parts()).toEqual(['Ana$50', 'Bia$50'])

  fireEvent.click(screen.getByRole('button', { name: 'By income' }))
  type('Income of Ana', '6000')
  expect(save().disabled).toBe(true)
  type('Income of Bia', '4000')
  expect(parts()).toEqual(['Ana$60', 'Bia$40'])

  fireEvent.click(save())
  await waitFor(() =>
    expect(onSave).toHaveBeenCalledWith({
      mode: 'income',
      percents: { ana: 60, bia: 40 },
    }),
  )
})

test('parts set by hand wait until they add up to the total', () => {
  render(
    <RecordDialogFinance9 {...dialog} defaultMode="custom" onSave={mock()} />,
  )
  type('Part of Ana, in %', '40')
  expect(screen.getByText('10% still has no one to pay it.')).toBeTruthy()
  expect(save().disabled).toBe(true)
  type('Part of Bia, in %', '60')
  expect(parts()).toEqual(['Ana$40', 'Bia$60'])
  expect(save().disabled).toBe(false)
})
