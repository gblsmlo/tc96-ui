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

const reimbursement = defineSettings({
  defaults: { base: null, days: '' },
  fields: [
    {
      control: 'select',
      id: 'base',
      options: [{ label: 'Gross', value: 'gross' }],
      placeholder: 'Pick a base',
      title: 'Base',
    },
    {
      control: 'input',
      description: 'Days until the refund.',
      id: 'days',
      inputMode: 'numeric',
      title: 'Refund',
      unit: 'days',
    },
  ],
})

test('a refused field announces the refusal in place of its description', async () => {
  await draw(
    <SettingsFields
      errors={{ days: 'Type a whole number.' }}
      schema={reimbursement}
    />,
  )
  const days = screen.getByRole('textbox', { name: 'Refund (days)' })

  expect(screen.getByRole('alert').textContent).toBe('Type a whole number.')
  expect(screen.queryByText('Days until the refund.')).toBeNull()
  expect(days.getAttribute('aria-invalid')).toBe('true')
  expect(days.getAttribute('aria-describedby')).toBe(
    screen.getByRole('alert').id,
  )
})

test('a refused input keeps the text the person typed', async () => {
  const onValueChange = mock()
  const fields = (errors?: { days: string }) => (
    <SettingsFields
      errors={errors}
      onValueChange={onValueChange}
      schema={reimbursement}
      value={reimbursement.defaults}
    />
  )
  const view = render(fields())
  const days = screen.getByRole<HTMLInputElement>('textbox', {
    name: 'Refund (days)',
  })
  await act(async () => fireEvent.change(days, { target: { value: 'ten' } }))
  await act(async () => fireEvent.blur(days))
  await act(async () => view.rerender(fields({ days: 'Refused.' })))

  expect(onValueChange).toHaveBeenCalledWith(
    { base: null, days: 'ten' },
    { id: 'days' },
  )
  expect(days.value).toBe('ten')
})

test('disabled takes every field or the ones it names', async () => {
  const view = render(
    <SettingsFields disabled={['days']} schema={reimbursement} />,
  )
  const days = screen.getByRole<HTMLInputElement>('textbox', {
    name: 'Refund (days)',
  })
  const isBaseDisabled = () =>
    screen.getByRole('combobox', { name: 'Base' }).hasAttribute('disabled')

  expect(days.disabled).toBe(true)
  expect(isBaseDisabled()).toBe(false)
  await act(async () =>
    view.rerender(<SettingsFields disabled schema={reimbursement} />),
  )
  expect(isBaseDisabled()).toBe(true)
})

test('a refused field reports going back to its value, so the refusal can go', async () => {
  const onValueChange = mock()
  await draw(
    <SettingsFields
      errors={{ days: 'Refused.' }}
      onValueChange={onValueChange}
      schema={reimbursement}
      value={reimbursement.defaults}
    />,
  )
  const days = screen.getByRole<HTMLInputElement>('textbox', {
    name: 'Refund (days)',
  })
  await act(async () => fireEvent.change(days, { target: { value: 'ten' } }))
  await act(async () => fireEvent.keyDown(days, { key: 'Escape' }))

  expect(days.value).toBe('')
  expect(onValueChange).toHaveBeenCalledTimes(1)
  expect(onValueChange).toHaveBeenCalledWith(reimbursement.defaults, {
    id: 'days',
  })
})
