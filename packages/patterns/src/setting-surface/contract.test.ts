import {
  type SettingsPartName,
  type SettingsSectionTitleContractProps,
  settingsPartNames,
} from '@tc96/core/contracts/setting-surface'
import { expect, expectTypeOf, test } from 'bun:test'
import * as composition from './composition'
import type { SettingsSectionTitleProps } from './core'

test('the web settings have the parts of the contract', () => {
  const webParts: Record<SettingsPartName, unknown> = composition
  for (const part of settingsPartNames)
    expect(typeof webParts[part]).toBe('function')
  expectTypeOf<SettingsSectionTitleContractProps>().toExtend<SettingsSectionTitleProps>()
})
