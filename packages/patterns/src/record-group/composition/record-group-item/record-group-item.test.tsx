import { afterEach, expect, mock, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { RecordGroupItem } = await import('./record-group-item')

afterEach(cleanup)

test('without a target it is text', () => {
  render(<RecordGroupItem meta="Paid" title="Installment 1" />)

  expect(screen.queryByText('Installment 1')).not.toBeNull()
  expect(screen.queryByRole('link')).toBeNull()
  expect(screen.queryByRole('button')).toBeNull()
})

test('href makes a link named by the title and described by the meta', () => {
  render(
    <RecordGroupItem
      href="#/installments/first"
      meta="Paid"
      title="Installment 1"
    />,
  )

  expect(
    screen
      .getByRole('link', { description: 'Paid', name: 'Installment 1' })
      .getAttribute('href'),
  ).toBe('#/installments/first')
})

test('onClick alone makes a button', () => {
  const onClick = mock()
  render(<RecordGroupItem onClick={onClick} title="signed-agreement.pdf" />)
  fireEvent.click(screen.getByRole('button', { name: 'signed-agreement.pdf' }))

  expect(onClick).toHaveBeenCalledTimes(1)
  expect(screen.queryByRole('link')).toBeNull()
})

test('render keeps its own target and wins over href', () => {
  const onClick = mock()
  render(
    <RecordGroupItem
      href="#/ignored"
      onClick={onClick}
      render={<a download="" href="/files/agreement.pdf" />}
      title="signed-agreement.pdf"
    />,
  )
  const link = screen.getByRole('link', { name: 'signed-agreement.pdf' })
  fireEvent.click(link)

  expect(link.getAttribute('href')).toBe('/files/agreement.pdf')
  expect(link.hasAttribute('download')).toBe(true)
  expect(onClick).toHaveBeenCalledTimes(1)
})

test('a trailing control sits outside the link and its name', () => {
  render(
    <RecordGroupItem
      href="#/installments/first"
      title="Installment 1"
      trailing={<button type="button">Remind</button>}
    />,
  )
  const link = screen.getByRole('link', { name: 'Installment 1' })

  expect(link.contains(screen.getByRole('button', { name: 'Remind' }))).toBe(
    false,
  )
})

test('active marks the link of the current page', () => {
  render(
    <>
      <RecordGroupItem active href="#/first" title="First" />
      <RecordGroupItem href="#/second" title="Second" />
    </>,
  )

  expect(
    screen.getByRole('link', { name: 'First' }).getAttribute('aria-current'),
  ).toBe('page')
  expect(
    screen.getByRole('link', { name: 'Second' }).hasAttribute('aria-current'),
  ).toBe(false)
})
