import { afterEach, expect, mock, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('./test/dom')

const { act, cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const {
  defineSettings,
  SettingsCollapsed,
  SettingsFields,
  SettingsRow,
  SettingsSection,
  SettingsSectionHeader,
  SettingsSectionTitle,
} = await import('./index')

afterEach(cleanup)

const draw = (ui: ReactElement) => act(async () => render(ui))

const schema = defineSettings({
  defaults: { digest: false, language: 'en', name: 'Acme' },
  fields: [
    { control: 'input', icon: 'client', id: 'name', title: 'Workspace name' },
    {
      control: 'select',
      icon: 'unknown',
      id: 'language',
      options: [{ label: 'English', value: 'en' }],
      title: 'Language',
    },
    { control: 'slot', id: 'tags' },
    { control: 'switch', id: 'digest', title: 'Weekly digest' },
  ],
})

const slot = (name: string) =>
  document.querySelectorAll(`[data-slot="${name}"]`).length

test('a section with a header is a region named by its title', async () => {
  await draw(
    <SettingsSection
      header={
        <SettingsSectionHeader>
          <SettingsSectionTitle>General</SettingsSectionTitle>
        </SettingsSectionHeader>
      }
    />,
  )

  expect(screen.getByRole('region', { name: 'General' })).toBeTruthy()
})

test('a group title ranks under the section title and still names its region', async () => {
  await draw(
    <SettingsSection
      header={
        <SettingsSectionHeader>
          <SettingsSectionTitle level={3}>Communication</SettingsSectionTitle>
        </SettingsSectionHeader>
      }
    />,
  )
  const region = screen.getByRole('region', { name: 'Communication' })

  expect(within(region).getByRole('heading', { level: 3 })).toBeTruthy()
})

test('a section with no header is no landmark and has no heading', async () => {
  await draw(
    <SettingsSection>
      <SettingsRow title="Plan" />
    </SettingsSection>,
  )

  expect(screen.queryByRole('region')).toBeNull()
  expect(screen.queryByRole('heading')).toBeNull()
})

test('a row with only a title draws no empty cell', async () => {
  await draw(<SettingsRow title="Plan" />)

  expect(slot('settings-row-start')).toBe(0)
  expect(slot('settings-row-description')).toBe(0)
  expect(slot('settings-row-end')).toBe(0)
})

test('each control is named by the title of its field', async () => {
  await draw(<SettingsFields schema={schema} />)

  expect(screen.getByRole('textbox', { name: 'Workspace name' })).toBeTruthy()
  expect(screen.getByRole('combobox', { name: 'Language' })).toBeTruthy()
  expect(screen.getByRole('switch', { name: 'Weekly digest' })).toBeTruthy()
})

test('an icon comes from the vocabulary, and an unknown name draws none', async () => {
  await draw(<SettingsFields schema={schema} />)

  expect(slot('settings-row-start')).toBe(1)
})

test('the icons prop wins over the vocabulary', async () => {
  const Own = () => <svg data-own="" />
  await draw(
    <SettingsFields icons={{ client: Own as never }} schema={schema} />,
  )

  expect(document.querySelectorAll('[data-own]').length).toBe(1)
})

test('a slot takes the place of its field, and nothing when it is empty', async () => {
  const { rerender } = await draw(<SettingsFields schema={schema} />)
  expect(slot('settings-fields-slot')).toBe(0)

  await act(async () =>
    rerender(<SettingsFields schema={schema} slots={{ tags: <p>Tags</p> }} />),
  )
  const order = [
    ...(document.querySelector('[data-slot="settings-fields"]')?.children ??
      []),
  ].map((child) => child.getAttribute('data-slot'))

  expect(order).toEqual([
    'settings-row',
    'settings-row',
    'settings-fields-slot',
    'settings-row',
  ])
})

test('with a value the fields show what the caller keeps', async () => {
  const onValueChange = mock()
  await draw(
    <SettingsFields
      onValueChange={onValueChange}
      schema={schema}
      value={schema.defaults}
    />,
  )
  const digest = screen.getByRole('switch')
  await act(async () => {
    fireEvent.click(digest)
  })

  expect(onValueChange).toHaveBeenCalledTimes(1)
  expect(digest.getAttribute('aria-checked')).toBe('false')
})

test('an item with no content is named and has nothing to press', async () => {
  await draw(<SettingsCollapsed title="Lost" />)
  const group = screen.getByRole('region', { name: 'Lost' })

  expect(within(group).queryByRole('button')).toBeNull()
})
