import { afterEach, expect, mock, test } from 'bun:test'
import type { ComponentProps } from 'react'

await import('../test/dom')

const { act, cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const { CollectionToolbar } =
  await import('../../components/collection-toolbar')
const { defineViewSwitcher } = await import('../lib/view-switcher-schema')
const { ViewSwitcher } = await import('./view-switcher')

afterEach(cleanup)

const schema = defineViewSwitcher({
  groups: [
    {
      id: 'fixed',
      label: 'Views',
      views: [
        { icon: 'own', id: 'all', label: 'All' },
        { icon: 'unknown', id: 'team', label: 'Team' },
      ],
    },
    {
      actions: ['rename', 'duplicate', 'delete', 'update'],
      id: 'saved',
      label: 'Saved',
      showLabel: true,
    },
  ],
  search: { minViews: 3 },
})

const views = { saved: [{ id: 'mine', label: 'Mine' }] }

const open = async (
  props: Partial<ComponentProps<typeof ViewSwitcher<typeof schema>>> = {},
) => {
  await act(async () => {
    render(
      <CollectionToolbar
        aria-label="Contacts"
        left={<ViewSwitcher schema={schema} views={views} {...props} />}
      />,
    )
  })
  const trigger = screen.getByRole('button')
  await act(async () => {
    fireEvent.click(trigger)
  })
  return { popover: within(screen.getByRole('dialog')), trigger }
}

const names = (scope: { getAllByRole: typeof screen.getAllByRole }) =>
  scope
    .getAllByRole('button')
    .map((button) => button.getAttribute('aria-label') ?? button.textContent)
    .filter((name) => name !== '')

test('the trigger and the popover are named by the selected view', async () => {
  const { trigger } = await open({ defaultValue: 'mine' })

  expect(trigger.textContent).toBe('Mine')
  expect(screen.getByRole('dialog', { name: 'Mine' })).toBeTruthy()
})

test('with no view selected the trigger asks for one', async () => {
  const { trigger } = await open({ value: null })

  expect(trigger.textContent).toBe('Select view')
})

test('only the selected view is marked as current', async () => {
  const { popover } = await open()

  expect(
    popover
      .getAllByRole('button')
      .filter((button) => button.getAttribute('aria-current') === 'true')
      .map((button) => button.textContent),
  ).toEqual(['All'])
})

test('every group is named, and shows its name only with showLabel', async () => {
  const { popover } = await open()

  expect(popover.getByRole('group', { name: 'Views' })).toBeTruthy()
  expect(popover.getByRole('group', { name: 'Saved' })).toBeTruthy()
  expect(popover.queryByText('Views')).toBeNull()
  expect(popover.getByText('Saved')).toBeTruthy()
})

test('without handlers there is no action and no create', async () => {
  const { popover } = await open({ defaultValue: 'mine', modified: true })

  expect(names(popover)).toEqual(['All', 'Team', 'Mine'])
})

test('update and create come last, in this order', async () => {
  const { popover } = await open({
    defaultValue: 'mine',
    modified: true,
    onAction: mock(),
    onCreate: mock(),
  })

  expect(names(popover)).toEqual([
    'All',
    'Team',
    'Mine',
    'Options for Mine',
    'Update view',
    'Create view',
  ])
})

test('update needs an edited view of a group that allows it', async () => {
  const { popover } = await open({ modified: true, onAction: mock() })
  expect(popover.queryByRole('button', { name: 'Update view' })).toBeNull()
  cleanup()

  const unedited = await open({ defaultValue: 'mine', onAction: mock() })
  expect(
    unedited.popover.queryByRole('button', { name: 'Update view' }),
  ).toBeNull()
})

test('while a change is pending, update and duplicate are disabled', async () => {
  const { popover } = await open({
    defaultValue: 'mine',
    modified: true,
    onAction: mock(),
    pending: true,
  })
  expect(
    popover.getByRole('button', { name: 'Update view' }).matches(':disabled'),
  ).toBe(true)

  await act(async () => {
    fireEvent.click(popover.getByRole('button', { name: 'Options for Mine' }))
  })

  expect(
    screen
      .getAllByRole('menuitem')
      .map((item) => [item.textContent, item.getAttribute('aria-disabled')]),
  ).toEqual([
    ['Rename', null],
    ['Duplicate', 'true'],
    ['Delete', null],
  ])
})

test('a count of zero shows, and formatCountLabel names the row', async () => {
  const { popover } = await open({
    counts: { all: 0 },
    formatCountLabel: (label, count) => `${label}, ${count} people`,
  })

  expect(
    popover.getByRole('button', { name: 'All, 0 people' }).textContent,
  ).toBe('All0')
  expect(popover.getByRole('button', { name: 'Team' })).toBeTruthy()
})

test('a loading group keeps its known views and is busy', async () => {
  const { popover } = await open({ loading: { saved: true } })
  const saved = popover.getByRole('group', { name: 'Saved' })

  expect(saved.getAttribute('aria-busy')).toBe('true')
  expect(within(saved).getByRole('button', { name: 'Mine' })).toBeTruthy()
  expect(
    saved.querySelectorAll('[data-slot="skeleton"]').length,
  ).toBeGreaterThan(0)
  expect(
    popover.getByRole('group', { name: 'Views' }).hasAttribute('aria-busy'),
  ).toBe(false)
})

test('the search shows only from minViews', async () => {
  const { popover } = await open()
  expect(popover.getByRole('searchbox', { name: 'Search views' })).toBeTruthy()
  cleanup()

  const fewer = await open({ views: undefined })
  expect(fewer.popover.queryByRole('searchbox')).toBeNull()
})

test('an icon comes from the icons prop, and an unknown name draws none', async () => {
  const { popover } = await open({ icons: { own: () => <i data-own="" /> } })
  const row = (name: string) => popover.getByRole('button', { name })

  expect(row('All').querySelector('[data-own]')).toBeTruthy()
  expect(row('Team').children.length).toBe(1)
})
