import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')

const { Finance6 } = await import('./finance-6')

afterEach(cleanup)

const rowOf = async (name: string) => {
  const row = (await screen.findByText(name)).closest('tr')
  if (!row) throw new Error(`No row for ${name}`)
  return within(row)
}

const purchase = {
  amountCents: 10_000,
  card: 'Card',
  count: 10,
  endsOn: '2027-04-01',
  id: 'fridge',
  paid: 6,
  remainingCents: 40_000,
  title: 'Fridge',
} as const

test('a tried purchase adds to each month it reaches, and reports nothing', async () => {
  const onAction = mock()
  render(
    <Finance6
      months={['Jan', 'Feb', 'Mar'].map((label) => ({
        amountCents: 10_000,
        id: label,
        label,
      }))}
      onAction={onAction}
      records={[purchase]}
    />,
  )
  const strip = within(
    await screen.findByRole('region', {
      name: 'What installments take in each month',
    }),
  )
  const type = (name: string, value: string) => {
    const field = strip.getByRole('textbox', { name })
    fireEvent.change(field, { target: { value } })
    fireEvent.blur(field)
  }
  type('Number of installments', '2')
  type('Try a purchase of', '300')

  const months = strip.getAllByRole('listitem').map((item) => item.textContent)
  expect(months[0]).toContain('250.00')
  expect(months[1]).toContain('250.00')
  expect(months[2]).toContain('100.00')
  expect(strip.getByRole('status').textContent).toMatch(
    /^Adds .*150\.00 a month$/,
  )
  expect(onAction).not.toHaveBeenCalled()
})

test('without months the strip is hidden', async () => {
  render(<Finance6 records={[purchase]} />)
  await rowOf('Fridge')
  expect(screen.queryByRole('region', { name: /installments take/ })).toBeNull()
})
