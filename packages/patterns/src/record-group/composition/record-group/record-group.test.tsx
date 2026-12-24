import { afterEach, describe, expect, mock, test } from 'bun:test'
import type { RecordGroupProps } from '../../core'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { RecordGroup } = await import('./record-group')
const { RecordGroupRow } = await import('../record-group-row/record-group-row')

afterEach(cleanup)

const group = (props: RecordGroupProps = {}) => (
  <RecordGroup title="Contract" {...props}>
    {props.children ?? <RecordGroupRow label="Amount">$ 42,000</RecordGroupRow>}
  </RecordGroup>
)

const footer = <button type="button">View history</button>
const trigger = () => screen.getByRole('button', { name: 'Contract' })
const isOpen = () => trigger().getAttribute('aria-expanded') === 'true'
const nameOf = (element: HTMLElement) =>
  element.getAttribute('aria-label') ?? element.textContent

describe('name and role', () => {
  test('the title is a heading and names the region', () => {
    render(group())

    expect(screen.queryByRole('region', { name: 'Contract' })).not.toBeNull()
    expect(
      screen.queryByRole('heading', { level: 2, name: 'Contract' }),
    ).not.toBeNull()
  })

  test('without a title it is no landmark', () => {
    render(group({ collapsible: false, title: undefined }))

    expect(screen.queryByText('Amount')).not.toBeNull()
    expect(screen.queryByRole('heading')).toBeNull()
    expect(screen.queryByRole('region')).toBeNull()
  })

  test('the count is read with the title', () => {
    render(group({ count: 4 }))

    expect(screen.queryByRole('region', { name: 'Contract 4' })).not.toBeNull()
  })

  test('not collapsible: the rows show and there is no trigger', () => {
    render(group({ collapsible: false }))

    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.queryByText('Amount')).not.toBeNull()
  })
})

describe('header actions', () => {
  test('keep their order after the title', () => {
    render(
      group({
        actions: <button type="button">Export</button>,
        add: { label: 'Add' },
        filter: { label: 'Filter' },
        viewAll: { label: 'View all', onClick: () => undefined },
      }),
    )

    expect(screen.getAllByRole('button').map(nameOf)).toEqual([
      'Contract',
      'Export',
      'View all',
      'Filter',
      'Add',
    ])
  })

  test('a disabled add reaches the button', () => {
    render(group({ add: { disabled: true, label: 'Add' } }))

    expect(
      screen.getByRole('button', { name: 'Add' }).hasAttribute('disabled'),
    ).toBe(true)
  })

  test('add without types has no button', () => {
    render(group({ add: { items: [], label: 'Add' } }))

    expect(screen.queryByRole('button', { name: 'Add' })).toBeNull()
  })

  test('the add menu divides its types', async () => {
    render(
      group({
        add: {
          items: [
            { id: 'document', label: 'Document' },
            { type: 'separator' },
            { id: 'upload', label: 'Upload a file' },
          ],
          label: 'Add',
        },
      }),
    )
    fireEvent.click(screen.getByRole('button', { name: 'Add' }))
    const menu = await screen.findByRole('menu')

    expect(
      [...menu.querySelectorAll('[role="menuitem"], [role="separator"]')].map(
        (entry) => entry.textContent || 'separator',
      ),
    ).toEqual(['Document', 'separator', 'Upload a file'])
  })
})

describe('loading, empty and error', () => {
  test('loading is announced, keeps the labels and hides the rest', () => {
    render(
      group({
        count: 4,
        footer,
        loading: true,
        loadingLabel: 'Loading the contract',
      }),
    )

    expect(
      screen
        .getByRole('region', { name: 'Contract' })
        .getAttribute('aria-busy'),
    ).toBe('true')
    expect(
      screen.queryByRole('status', { name: 'Loading the contract' }),
    ).not.toBeNull()
    expect(screen.queryByText('Amount')).not.toBeNull()
    expect(screen.queryByText('$ 42,000')).toBeNull()
    expect(screen.queryByText('4')).toBeNull()
    expect(screen.queryByRole('button', { name: 'View history' })).toBeNull()
  })

  test('an error wins over empty', () => {
    render(
      group({
        empty: true,
        emptyLabel: 'No properties yet',
        error: 'The contract could not be loaded.',
      }),
    )

    expect(screen.getByRole('alert').textContent).toBe(
      'The contract could not be loaded.',
    )
    expect(screen.queryByText('No properties yet')).toBeNull()
  })

  test('empty starts closed and shows its text and footer once opened', () => {
    render(group({ empty: true, emptyLabel: 'No properties yet', footer }))

    expect(isOpen()).toBe(false)
    expect(screen.queryByText('No properties yet')).toBeNull()
    fireEvent.click(trigger())
    expect(screen.queryByText('No properties yet')).not.toBeNull()
    expect(
      screen.queryByRole('button', { name: 'View history' }),
    ).not.toBeNull()
  })
})

describe('who decides if it is open', () => {
  test('rows arriving open it without a report', () => {
    const onOpenChange = mock()
    const { rerender } = render(group({ empty: true, onOpenChange }))
    rerender(group({ empty: false, onOpenChange }))

    expect(isOpen()).toBe(true)
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  test('becoming empty leaves it open', () => {
    const { rerender } = render(group({ empty: false }))
    rerender(group({ empty: true }))

    expect(isOpen()).toBe(true)
  })

  test('a close by the user survives new rows', () => {
    const { rerender } = render(group({ empty: true }))
    rerender(group({ empty: false }))
    fireEvent.click(trigger())
    rerender(group({ children: <p>Changed row</p>, empty: false }))

    expect(isOpen()).toBe(false)
  })

  test('a controlled open wins over empty', () => {
    const { rerender } = render(group({ empty: true, open: true }))
    expect(isOpen()).toBe(true)
    rerender(group({ empty: false, open: false }))

    expect(isOpen()).toBe(false)
  })

  test('rows arriving while controlled do not open it afterwards', () => {
    const { rerender } = render(group({ empty: true, open: true }))
    rerender(group({ empty: false, open: true }))
    rerender(group({ empty: false }))

    expect(isOpen()).toBe(false)
  })
})
