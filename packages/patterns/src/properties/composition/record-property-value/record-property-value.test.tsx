import { afterEach, expect, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, render, within } = await import('@testing-library/react')
const { defineRecordProperties } = await import('../../core')
const { RecordPropertyValue } = await import('./record-property-value')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const schema = defineRecordProperties({
  properties: [
    {
      id: 'channel',
      kind: 'select',
      label: 'Channel',
      options: [
        { label: 'Email', value: 'email' },
        { label: 'Phone', value: 'phone' },
      ],
    },
    { id: 'owner', kind: 'person', label: 'Owner' },
    { id: 'code', kind: 'text', label: 'Code', readOnly: true },
  ],
})
const [channel, owner, code] = schema.properties

test('the kind of the property picks the display, named by its label', () => {
  if (!(channel && owner)) throw new Error('The schema lost a property.')
  const view = draw(
    <>
      <RecordPropertyValue
        onValueChange={() => undefined}
        property={channel}
        value="email"
      />
      <RecordPropertyValue
        options={[{ label: 'Ana Souza', value: 'ana' }]}
        property={owner}
        value="ana"
      />
    </>,
  )

  expect(view.getByRole('combobox', { name: 'Channel: Email' })).toBeDefined()
  expect(view.getByRole('img', { name: 'Owner: Ana Souza' })).toBeDefined()
})

test('a read-only property stays so with a handler', () => {
  if (!code) throw new Error('The schema lost a property.')
  const view = draw(
    <RecordPropertyValue
      onValueChange={() => undefined}
      property={code}
      value="TC-104"
    />,
  )

  expect(view.getByText('TC-104')).toBeDefined()
  expect(view.queryByRole('button')).toBeNull()
  expect(view.queryByRole('textbox')).toBeNull()
})
