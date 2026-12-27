import { describe, expect, jest, test } from '@jest/globals'
import { recordGroupPartNames } from '@tc96/core/contracts/record-group'
import { fireEvent, render, screen } from '@testing-library/react-native'
import * as recordGroup from './record-group'
import { TaskGroup } from './record-group-fixtures'

const { RecordGroup, RecordGroupRow } = recordGroup
const trigger = () => screen.getByRole('button', { name: /Properties/ })

describe('RecordGroup', () => {
  test('exports every part of the contract', () => {
    for (const name of recordGroupPartNames)
      expect(recordGroup[name]).toBeInstanceOf(Function)
  })

  test('closes and opens from its title', async () => {
    const onOpenChange = jest.fn()
    await render(<TaskGroup onOpenChange={onOpenChange} />)
    expect(trigger().props.accessibilityState.expanded).toBe(true)
    await fireEvent.press(trigger())
    expect(screen.queryByText('Ana Souza')).toBeNull()
    await fireEvent.press(trigger())
    expect(screen.getByText('Ana Souza')).toBeTruthy()
    expect(onOpenChange.mock.calls).toEqual([[false], [true]])
  })

  test('follows the caller when controlled', async () => {
    await render(<TaskGroup open />)
    await fireEvent.press(trigger())
    expect(screen.getByText('Ana Souza')).toBeTruthy()
  })

  test('an empty group starts closed and opens when it gets rows', async () => {
    const { rerender } = await render(
      <RecordGroup empty emptyLabel="Nothing yet." title="Properties" />,
    )
    expect(screen.queryByText('Nothing yet.')).toBeNull()
    await fireEvent.press(trigger())
    expect(screen.getByText('Nothing yet.')).toBeTruthy()
    await fireEvent.press(trigger())
    await rerender(
      <RecordGroup title="Properties">
        <RecordGroupRow label="Owner">Ana Souza</RecordGroupRow>
      </RecordGroup>,
    )
    expect(screen.getByText('Ana Souza')).toBeTruthy()
  })

  test('an error wins over empty and shows at once', async () => {
    await render(
      <RecordGroup
        empty
        emptyLabel="Nothing yet."
        error="It did not load."
        title="Properties"
      />,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('It did not load.')
    expect(screen.queryByText('Nothing yet.')).toBeNull()
  })

  test('loading keeps the labels and hides the values and the footer', async () => {
    await render(<TaskGroup footer="Footer" loading loadingLabel="Loading" />)
    expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeTruthy()
    expect(screen.getByText('Owner')).toBeTruthy()
    expect(screen.queryByText('Ana Souza')).toBeNull()
    expect(screen.queryByText('Footer')).toBeNull()
  })

  test('not collapsible: the title is a heading, not a button', async () => {
    await render(<TaskGroup collapsible={false} defaultOpen={false} />)
    expect(screen.getByRole('heading', { name: 'Properties' })).toBeTruthy()
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getByText('Ana Souza')).toBeTruthy()
  })
})
