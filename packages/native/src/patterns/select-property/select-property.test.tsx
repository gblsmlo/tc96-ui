import { describe, expect, jest, test } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { SelectProperty } from './select-property'
import { selectPropertyArgs } from './select-property-fixtures'

const trigger = () => screen.getByRole('combobox', { name: 'Status' })

describe('SelectProperty', () => {
  test('shows the value and changes it from the list', async () => {
    const onValueChange = jest.fn()
    await render(
      <SelectProperty {...selectPropertyArgs} onValueChange={onValueChange} />,
    )
    expect(trigger().props.accessibilityValue).toEqual({ text: 'To do' })
    await fireEvent.press(trigger())
    await fireEvent.press(screen.getByRole('radio', { name: /Done/ }))
    expect(onValueChange.mock.calls).toEqual([['done']])
  })

  test('the empty option clears the value, and only when there is one', async () => {
    const onValueChange = jest.fn()
    const props = {
      ...selectPropertyArgs,
      emptyLabel: 'None',
      onValueChange,
    }
    const { rerender } = await render(<SelectProperty {...props} />)
    await fireEvent.press(trigger())
    await fireEvent.press(screen.getByRole('radio', { name: 'None' }))
    expect(onValueChange.mock.calls).toEqual([[null]])
    await rerender(<SelectProperty {...props} value={null} />)
    await fireEvent.press(trigger())
    await fireEvent.press(screen.getByRole('radio', { name: 'None' }))
    expect(onValueChange).toHaveBeenCalledTimes(1)
  })

  test('read only shows the value with its name and no control', async () => {
    await render(<SelectProperty {...selectPropertyArgs} readOnly />)
    expect(screen.queryByRole('combobox')).toBeNull()
    expect(screen.getByLabelText('Status: To do')).toBeTruthy()
  })
})
