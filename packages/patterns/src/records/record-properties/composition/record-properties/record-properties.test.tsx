import { afterEach, expect, mock, test } from 'bun:test'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { defineRecordProperties } = await import('../../../../properties/core')
const { RecordProperties } = await import('./record-properties')

afterEach(cleanup)

const schema = defineRecordProperties({
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: 'Status',
      options: [{ icon: 'star', label: 'Signed', value: 'signed' }],
    },
    {
      icon: 'type',
      id: 'type',
      kind: 'select',
      label: 'Type',
      options: [{ label: 'Review', value: 'review' }],
    },
    { icon: 'person', id: 'owner', kind: 'person', label: 'Owner' },
  ],
})

const value = { owner: 'ana', status: 'signed', type: 'review' } as const

const options = { owner: [{ label: 'Ana Souza', value: 'ana' }] }

const row = (label: string) => {
  const found = [
    ...document.querySelectorAll('[data-slot=record-group-row]'),
  ].find(
    (entry) =>
      entry.querySelector('[data-slot=record-group-row-label]')?.textContent ===
      label,
  )
  if (!found) throw new Error(`no row for ${label}`)
  return found
}

const labelIcon = (label: string) =>
  row(label).querySelector('[data-slot=record-group-row-label] svg')

const valueText = (label: string) =>
  row(label).querySelector('[data-slot=record-group-row-value]')?.textContent

test('draws a row per property, in the order of the schema', () => {
  render(
    <RecordProperties
      ariaLabel="Task"
      options={options}
      schema={schema}
      value={value}
    />,
  )

  expect(
    [
      ...screen
        .getByRole('group', { name: 'Task' })
        .querySelectorAll('[data-slot=record-group-row-label]'),
    ].map((label) => label.textContent),
  ).toEqual(['Status', 'Type', 'Owner'])
  expect(valueText('Status')).toContain('Signed')
  expect(valueText('Owner')).toContain('Ana Souza')
})

test('labelIcons takes the icon of every label away', () => {
  const { rerender } = render(<RecordProperties schema={schema} />)
  expect(labelIcon('Status')).toBeTruthy()

  rerender(<RecordProperties labelIcons={false} schema={schema} />)
  expect(labelIcon('Status')).toBeNull()
})

test('a badge with its own icon takes the icon of the label away', () => {
  render(<RecordProperties schema={schema} value={value} variant="badge" />)

  expect(labelIcon('Status')).toBeNull()
  expect(labelIcon('Type')).toBeTruthy()
})

test.each([
  ['every value', true, ['Loading Status', 'Loading Type', 'Loading Owner']],
  ['the values set to true', { owner: true }, ['Loading Owner']],
])('loading names %s', (_, loading, names) => {
  render(<RecordProperties loading={loading} schema={schema} value={value} />)
  const pending = screen.getAllByRole('status')

  expect(pending.map((entry) => entry.getAttribute('aria-label'))).toEqual(
    names,
  )
  expect(
    pending.every((entry) => entry.getAttribute('aria-busy') === 'true'),
  ).toBe(true)
})

test.each([
  ['readOnly', { onValueChange: mock(), readOnly: true }],
  ['no onValueChange', {}],
])('with %s no value can be edited', (_, props) => {
  render(<RecordProperties {...props} schema={schema} value={value} />)

  expect(screen.queryByRole('combobox')).toBeNull()
})

test('render replaces one display and reports the whole next value', () => {
  const onValueChange = mock()
  render(
    <RecordProperties
      onValueChange={onValueChange}
      render={{
        type: ({ onValueChange: change, property, value: current }) => (
          <button onClick={() => change('build')} type="button">
            {property.label}: {String(current)}
          </button>
        ),
      }}
      schema={schema}
      value={value}
    />,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Type: review' }))

  expect(onValueChange).toHaveBeenCalledTimes(1)
  expect(onValueChange).toHaveBeenCalledWith(
    { ...value, type: 'build' },
    { id: 'type' },
  )
})

test('a property with hideEmpty shows only with a value, and zero is one', () => {
  const amounts = defineRecordProperties({
    properties: [
      { hideEmpty: true, id: 'discount', kind: 'money', label: 'Discount' },
      { hideEmpty: true, id: 'reason', kind: 'text', label: 'Reason' },
      { id: 'note', kind: 'text', label: 'Note' },
    ],
  })
  render(
    <RecordProperties
      schema={amounts}
      value={{ discount: 0, note: null, reason: null }}
    />,
  )

  expect(
    [...document.querySelectorAll('[data-slot=record-group-row-label]')].map(
      (label) => label.textContent,
    ),
  ).toEqual(['Discount', 'Note'])
})
