import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { act, cleanup, fireEvent, render, screen, waitFor, within } =
  await import('@testing-library/react')
const { FunnelIcon } = await import('@phosphor-icons/react')
const { CollectionToolbar } =
  await import('../../../collection-toolbar/components/collection-toolbar')
const { ViewSettings, ViewSettingsSection } =
  await import('../../../collection-toolbar/view-settings/components')
const { FilterCheckboxSubmenu, FilterRadioSubmenu } =
  await import('./collection-filter-submenu')

afterEach(cleanup)

const press = (element: HTMLElement) =>
  act(async () => {
    fireEvent.click(element)
  })

const open = async (submenu: ReactElement) => {
  await act(async () => {
    render(
      <CollectionToolbar
        aria-label="Tasks"
        right={
          <ViewSettings>
            <ViewSettingsSection label="Filters">{submenu}</ViewSettingsSection>
          </ViewSettings>
        }
      />,
    )
  })
  await press(screen.getByRole('button'))
  await press(await screen.findByRole('menuitem'))
  await waitFor(() => expect(screen.getAllByRole('menu')).toHaveLength(2))
  return screen.getAllByRole('menu').at(-1) as HTMLElement
}

const checked = (menu: HTMLElement, role: string) =>
  within(menu)
    .getAllByRole(role)
    .map((item) => [item.textContent, item.getAttribute('aria-checked')])

const phases = [
  ['triage', 'Triage'],
  { label: 'Trial', options: [['hearing', 'Hearing']] },
] as const

test('a radio filter without a value marks its clear item', async () => {
  const menu = await open(
    <FilterRadioSubmenu
      clearLabel="All"
      icon={FunnelIcon}
      label="Type"
      onValueChange={() => undefined}
      options={[['person', 'Person']]}
    />,
  )

  expect(checked(menu, 'menuitemradio')).toEqual([
    ['All', 'true'],
    ['Person', 'false'],
  ])
})

test('a checkbox filter names its groups, and has a clear item only with a label', async () => {
  const menu = await open(
    <FilterCheckboxSubmenu
      icon={FunnelIcon}
      label="Phase"
      onValueChange={() => undefined}
      options={phases}
      value={[]}
    />,
  )

  expect(checked(menu, 'menuitemcheckbox').map(([name]) => name)).toEqual([
    'Triage',
    'Hearing',
  ])
  expect(
    within(within(menu).getByRole('group', { name: 'Trial' })).getByRole(
      'menuitemcheckbox',
    ).textContent,
  ).toBe('Hearing')
})

test('a checkbox filter that loads is busy and offers only the clear item', async () => {
  const menu = await open(
    <FilterCheckboxSubmenu
      clearLabel="All phases"
      icon={FunnelIcon}
      label="Phase"
      loading
      onValueChange={() => undefined}
      options={phases}
      value={[]}
    />,
  )

  expect(menu.getAttribute('aria-busy')).toBe('true')
  expect(menu.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(3)
  expect(checked(menu, 'menuitemcheckbox').map(([name]) => name)).toEqual([
    'All phases',
  ])
  expect(within(menu).queryByRole('group')).toBeNull()
})
