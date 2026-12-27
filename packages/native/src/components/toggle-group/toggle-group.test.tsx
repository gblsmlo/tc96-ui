import { describe, expect, jest, test } from '@jest/globals'
import {
  toggleGroupPartNames,
  toggleGroupSizeNames,
} from '@tc96/core/contracts/toggle-group'
import { fireEvent, render, screen } from '@testing-library/react-native'
import * as toggleGroup from './toggle-group'
import { SpeedGroup } from './toggle-group-fixtures'

const item = (name: string) => screen.getByRole('button', { name })
const pressed = () =>
  screen
    .queryAllByRole('button', { selected: true })
    .map((one) => screen.getAllByRole('button').indexOf(one))

describe('ToggleGroup', () => {
  test('exports every part of the contract', () => {
    for (const name of toggleGroupPartNames)
      expect(toggleGroup[name]).toBeInstanceOf(Function)
  })

  test('keeps one item pressed at a time', async () => {
    const onValueChange = jest.fn()
    await render(<SpeedGroup onValueChange={onValueChange} />)
    await fireEvent.press(item('0.5×'))
    expect(onValueChange).toHaveBeenLastCalledWith(['0.5'])
    expect(pressed()).toEqual([0])
  })

  test('releases the pressed item', async () => {
    const onValueChange = jest.fn()
    await render(<SpeedGroup onValueChange={onValueChange} />)
    await fireEvent.press(item('1×'))
    expect(onValueChange).toHaveBeenLastCalledWith([])
    expect(pressed()).toEqual([])
  })

  test('keeps several items pressed with multiple', async () => {
    const onValueChange = jest.fn()
    await render(<SpeedGroup multiple onValueChange={onValueChange} />)
    await fireEvent.press(item('1.25×'))
    expect(onValueChange).toHaveBeenLastCalledWith(['1', '1.25'])
    await fireEvent.press(item('1×'))
    expect(onValueChange).toHaveBeenLastCalledWith(['1.25'])
  })

  test('disabled ignores presses, for the group and for one item', async () => {
    const onValueChange = jest.fn()
    const { rerender } = await render(
      <SpeedGroup disabled onValueChange={onValueChange} />,
    )
    await fireEvent.press(item('0.5×'))
    await rerender(
      <SpeedGroup disabledItem="0.5" onValueChange={onValueChange} />,
    )
    await fireEvent.press(item('0.5×'))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  test('outline squares the corners where the items meet', async () => {
    await render(<SpeedGroup variant="outline" />)
    const corners = screen
      .getAllByRole('button')
      .map(({ props }) => props.className.match(/rounded-[lr]-none/g) ?? [])
    expect(corners).toEqual([
      ['rounded-r-none'],
      ['rounded-l-none', 'rounded-r-none'],
      ['rounded-l-none', 'rounded-r-none'],
      ['rounded-l-none'],
    ])
  })

  test('an item answers touches over at least 44 points of height', async () => {
    for (const size of toggleGroupSizeNames) {
      const { unmount } = await render(<SpeedGroup size={size} />)
      const { className, hitSlop } = item('1×').props
      const height = Number(/min-h-([\d.]+)/.exec(className)?.[1]) * 4
      expect(height + hitSlop.top + hitSlop.bottom).toBeGreaterThanOrEqual(44)
      await unmount()
    }
  })
})
