import {
  type WizardContractProps,
  type WizardPartName,
  wizardPartNames,
} from '@tc96/core/contracts/wizard'
import { expect, expectTypeOf, test } from 'bun:test'
import * as composition from './composition'
import type { WizardProps } from './core'

test('the web wizard has the parts and the props of the contract', () => {
  const webParts: Record<WizardPartName, unknown> = composition
  for (const part of wizardPartNames)
    expect(typeof webParts[part]).toBe('function')
  expectTypeOf<WizardContractProps>().toExtend<Omit<WizardProps, 'steps'>>()
})
