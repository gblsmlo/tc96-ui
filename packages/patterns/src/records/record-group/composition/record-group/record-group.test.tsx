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

  test('the chevron goes before the title with start', () => {
    render(group({ chevron: 'start' }))
    expect(trigger().firstElementChild?.tagName.toLowerCase()).toBe('svg')

    cleanup()
    render(group())
    expect(trigger().lastElementChild?.tagName.toLowerCase()).toBe('svg')
  })

  test('not collapsible: the rows show and there is no trigger', () => {
    render(group({ collapsible: false }))

    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.queryByText('Amount')).not.toBeNull()
  })
})

describe('actions', () => {
  test('stay outside the title and its name', () => {
    render(group({ actions: <button type="button">Export</button> }))

    expect(
      trigger().contains(screen.getByRole('button', { name: 'Export' })),
    ).toBe(false)
    expect(screen.queryByRole('region', { name: 'Contract' })).not.toBeNull()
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

  test('a slot left false by a condition draws nothing', () => {
    render(
      group({
        actions: false,
        empty: true,
        emptyLabel: 'No properties yet',
        error: false,
        open: true,
      }),
    )

    expect(screen.queryByRole('alert')).toBeNull()
    expect(screen.queryByText('No properties yet')).not.toBeNull()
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
