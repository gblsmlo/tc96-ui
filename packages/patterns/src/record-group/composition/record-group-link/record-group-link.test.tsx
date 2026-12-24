import { afterEach, expect, mock, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { RecordGroupLink } = await import('./record-group-link')

afterEach(cleanup)

test('its name includes the meta', () => {
  render(
    <RecordGroupLink href="#/installments/first" meta="Paid">
      Installment 1
    </RecordGroupLink>,
  )

  expect(
    screen
      .getByRole('link', { name: 'Installment 1 Paid' })
      .getAttribute('href'),
  ).toBe('#/installments/first')
})

test('renders as the given button and passes its click on', () => {
  const onClick = mock()
  render(
    <RecordGroupLink onClick={onClick} render={<button type="button" />}>
      signed-agreement.pdf
    </RecordGroupLink>,
  )
  fireEvent.click(screen.getByRole('button', { name: 'signed-agreement.pdf' }))

  expect(onClick).toHaveBeenCalledTimes(1)
  expect(screen.queryByRole('link')).toBeNull()
})
