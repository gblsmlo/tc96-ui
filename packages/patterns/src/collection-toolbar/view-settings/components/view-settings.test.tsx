import { afterEach, expect, mock, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../test/dom')

const { act, cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { ListIcon } = await import('@phosphor-icons/react')
const { CollectionToolbar } =
  await import('../../components/collection-toolbar')
const {
  defineViewSettings,
  ViewSettings,
  ViewSettingsMenu,
  ViewSettingsMenuButton,
  ViewSettingsSection,
} = await import('./index')

afterEach(cleanup)

const press = (element: HTMLElement) =>
  act(async () => {
    fireEvent.click(element)
  })

const open = async (ui: ReactElement) => {
  await act(async () => {
    render(<CollectionToolbar aria-label="Documents" right={ui} />)
  })
  const trigger = screen.getByRole('button')
  const name = trigger.textContent
  await press(trigger)
  return name
}

const rows = () =>
  screen.getAllByRole('menuitem').map((item) => item.textContent)

const mode = (value: string) => ({ icon: ListIcon, label: value, value })

const section = (
  <ViewSettingsSection label="Organize">
    <p>Rows</p>
  </ViewSettingsSection>
)

test('the trigger counts the active filters, and writes no zero', async () => {
  expect(await open(<ViewSettings>{section}</ViewSettings>)).toBe('Display')
  cleanup()

  expect(
    await open(<ViewSettings activeFilterCount={2}>{section}</ViewSettings>),
  ).toBe('Display (2)')
})

test('the footer has the items that have a handler, in this order', async () => {
  await open(
    <ViewSettings
      onClearFilters={mock()}
      onReset={mock()}
      onSavePreference={mock()}
    >
      {section}
    </ViewSettings>,
  )

  expect(rows()).toEqual(['Clear filters', 'Reset', 'Save preference'])
  expect(screen.getAllByRole('separator').length).toBe(1)
})

test('with no footer the menu does not end in a separator', async () => {
  await open(<ViewSettings>{section}</ViewSettings>)

  expect(screen.queryByRole('separator')).toBeNull()
})

test('one layout draws no tab, and four put the icon above the name', async () => {
  await open(<ViewSettings modes={[mode('list')]}>{section}</ViewSettings>)
  expect(screen.queryByRole('menuitemradio')).toBeNull()
  cleanup()

  await open(
    <ViewSettings modes={['a', 'b', 'c'].map(mode)}>{section}</ViewSettings>,
  )
  const layouts = () =>
    screen
      .getAllByRole('menuitemradio')
      .map((tab) => tab.getAttribute('data-layout'))
  expect(layouts()).toEqual(['inline', 'inline', 'inline'])
  cleanup()

  await open(
    <ViewSettings modes={['a', 'b', 'c', 'd'].map(mode)}>
      {section}
    </ViewSettings>,
  )
  expect(new Set(layouts())).toEqual(new Set(['stacked']))
})

const schema = defineViewSettings({
  defaults: { fields: ['name'], owner: null },
  fields: {
    fields: [
      { id: 'name', label: 'Name' },
      { id: 'folder', label: 'Folder' },
    ],
    id: 'fields',
    label: 'Fields',
  },
  sections: [
    {
      id: 'filters',
      items: [
        {
          allLabel: 'Anyone',
          countsAsFilter: true,
          id: 'owner',
          kind: 'single',
          label: 'Owner',
        },
      ],
      label: 'Filters',
    },
  ],
  version: 1,
})

test('an item waits for its options, and its section with it', async () => {
  await open(<ViewSettingsMenu schema={schema} />)
  expect(screen.queryByText('Filters')).toBeNull()
  cleanup()

  await open(
    <ViewSettingsMenu
      options={{ owner: [{ label: 'Marina', value: 'marina' }] }}
      schema={schema}
    />,
  )
  expect(screen.getByRole('group', { name: 'Filters' })).toBeTruthy()
  expect(rows()[0]).toBe('OwnerAnyone')
})

test('while its options load the submenu is busy and offers none', async () => {
  await open(<ViewSettingsMenu loading={{ owner: true }} schema={schema} />)
  await press(screen.getByRole('menuitem', { name: /^Owner/ }))

  expect(
    screen
      .getAllByRole('menu')
      .some((menu) => menu.getAttribute('aria-busy') === 'true'),
  ).toBe(true)
  expect(
    screen.getAllByRole('menuitemradio').map((option) => option.textContent),
  ).toEqual(['Anyone'])
})

test('the fields are one group, named with their number', async () => {
  await open(<ViewSettingsMenu schema={schema} />)

  expect(screen.getByRole('group', { name: 'Fields 2' })).toBeTruthy()
  expect(
    screen
      .getAllByRole('menuitemcheckbox')
      .map((field) => [field.textContent, field.getAttribute('aria-checked')]),
  ).toEqual([
    ['Name', 'true'],
    ['Folder', 'false'],
  ])
})

test('a change outside the menu enables the reset', async () => {
  const reset = () =>
    screen
      .getByRole('menuitem', { name: 'Reset' })
      .getAttribute('aria-disabled')
  await open(<ViewSettingsMenu schema={schema} />)
  expect(reset()).toBe('true')
  cleanup()

  await open(<ViewSettingsMenu modifiedOutside schema={schema} />)
  expect(reset()).toBeNull()
})

test('a menu button is named by its label, and shows its trailing', async () => {
  await act(async () => {
    render(
      <CollectionToolbar
        aria-label="Documents"
        right={
          <ViewSettingsMenuButton
            icon={ListIcon}
            label="Filters"
            trailing={<span>3</span>}
          >
            Rows
          </ViewSettingsMenuButton>
        }
      />,
    )
  })

  expect(screen.getByRole('button', { name: 'Filters' }).textContent).toBe('3')
})
