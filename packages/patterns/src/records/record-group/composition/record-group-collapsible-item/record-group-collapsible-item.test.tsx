import { afterEach, expect, mock, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { RecordGroupCollapsibleItem } =
  await import('./record-group-collapsible-item')

afterEach(cleanup)

test('starts closed, and its title shows the sub-items', () => {
  const onOpenChange = mock()
  render(
    <RecordGroupCollapsibleItem onOpenChange={onOpenChange} title="Retirees">
      Video ad
    </RecordGroupCollapsibleItem>,
  )
  const title = screen.getByRole('button', { name: 'Retirees' })
  expect(title.getAttribute('aria-expanded')).toBe('false')
  expect(screen.queryByText('Video ad')).toBeNull()

  fireEvent.click(title)
  expect(title.getAttribute('aria-expanded')).toBe('true')
  expect(screen.queryByText('Video ad')).not.toBeNull()
  expect(onOpenChange).toHaveBeenLastCalledWith(true)
})

test('follows open when controlled', () => {
  const item = (open: boolean) => (
    <RecordGroupCollapsibleItem open={open} title="Retirees">
      Video ad
    </RecordGroupCollapsibleItem>
  )
  const { rerender } = render(item(false))
  expect(screen.queryByText('Video ad')).toBeNull()
  rerender(item(true))

  expect(screen.queryByText('Video ad')).not.toBeNull()
})

test('its meta describes the title, and a control of trailing does not fold it', () => {
  render(
    <RecordGroupCollapsibleItem
      meta="Active"
      title="Retirees"
      trailing={<button type="button">Edit</button>}
    />,
  )
  const title = screen.getByRole('button', { name: 'Retirees' })
  const describedBy = title.getAttribute('aria-describedby') ?? ''
  expect(document.getElementById(describedBy)?.textContent).toBe('Active')

  fireEvent.click(screen.getByRole('button', { name: 'Edit' }))
  expect(title.getAttribute('aria-expanded')).toBe('false')
})
