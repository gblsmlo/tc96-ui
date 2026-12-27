import { describe, expect, test } from '@jest/globals'
import { settingsPartNames } from '@tc96/core/contracts/setting-surface'
import { fireEvent, render, screen } from '@testing-library/react-native'
import * as settings from './settings'
import { AppSettings } from './settings-fixtures'

describe('SettingsSection', () => {
  test('exports every part of the contract', () => {
    for (const name of settingsPartNames)
      expect(settings[name]).toBeInstanceOf(Function)
  })

  test('titles the section and keeps the control of a row within reach', async () => {
    await render(<AppSettings />)
    expect(screen.getByRole('heading', { name: 'Appearance' })).toBeTruthy()
    await fireEvent.press(screen.getByRole('combobox', { name: 'Theme' }))
    await fireEvent.press(screen.getByRole('radio', { name: 'Dark' }))
    expect(
      screen.getByRole('combobox', { name: 'Theme' }).props.accessibilityValue,
    ).toEqual({ text: 'Dark' })
  })
})
