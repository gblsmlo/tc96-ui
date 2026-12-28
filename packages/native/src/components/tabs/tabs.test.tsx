import { describe, expect, jest, test } from '@jest/globals'
import { tabsPartNames, tabsSizeNames } from '@tc96/core/contracts/tabs'
import { fireEvent, render, screen } from '@testing-library/react-native'
import * as tabs from './tabs'
import { ModeTabs } from './tabs-fixtures'

const tab = (name: string) => screen.getByRole('tab', { name })

describe('Tabs', () => {
  test('exports every part of the contract', () => {
    for (const name of tabsPartNames)
      expect(tabs[name]).toBeInstanceOf(Function)
  })

  test('shows only the panel of the selected tab', async () => {
    const onValueChange = jest.fn()
    await render(<ModeTabs onValueChange={onValueChange} />)
    expect(screen.getByRole('tab', { selected: true })).toBe(tab('Listen'))
    await fireEvent.press(tab('Gaps'))
    expect(onValueChange.mock.calls).toEqual([['gaps']])
    expect(screen.getByRole('tab', { selected: true })).toBe(tab('Gaps'))
    expect(screen.getByText('The content of Gaps.')).toBeTruthy()
    expect(screen.queryByText('The content of Listen.')).toBeNull()
  })

  test('pressing the selected tab changes nothing', async () => {
    const onValueChange = jest.fn()
    await render(<ModeTabs onValueChange={onValueChange} />)
    await fireEvent.press(tab('Listen'))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  test('follows the caller when controlled', async () => {
    const onValueChange = jest.fn()
    await render(<ModeTabs onValueChange={onValueChange} value="listen" />)
    await fireEvent.press(tab('Gaps'))
    expect(onValueChange).toHaveBeenCalledWith('gaps')
    expect(screen.getByRole('tab', { selected: true })).toBe(tab('Listen'))
  })

  test('a disabled tab ignores presses', async () => {
    const onValueChange = jest.fn()
    await render(<ModeTabs disabledTab="gaps" onValueChange={onValueChange} />)
    await fireEvent.press(screen.getByRole('tab', { disabled: true }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  test('a tab answers touches over at least 44 points of height', async () => {
    for (const size of tabsSizeNames) {
      const { unmount } = await render(<ModeTabs list={{ size }} />)
      const { className, hitSlop } = tab('Gaps').props
      const height = Number(/min-h-([\d.]+)/.exec(className)?.[1]) * 4
      expect(height + hitSlop.top + hitSlop.bottom).toBeGreaterThanOrEqual(44)
      await unmount()
    }
  })
})
