import { describe, expect, it } from 'bun:test'
import {
  legalMatterTakesPhase,
  legalMonitoringTakesState,
} from './shared/legal-options'

describe('legal options', () => {
  it('offer a matter only the phases of its kind and failed only to failed monitorings', () => {
    expect(legalMatterTakesPhase({ kind: 'lawsuit' }, { kind: 'matter' })).toBe(
      false,
    )
    expect(
      legalMatterTakesPhase({ kind: 'lawsuit' }, { kind: 'lawsuit' }),
    ).toBe(true)
    expect(legalMatterTakesPhase({ kind: 'matter' }, {})).toBe(true)
    expect(legalMonitoringTakesState({ state: 'active' }, 'failed')).toBe(false)
    expect(legalMonitoringTakesState({ state: 'failed' }, 'failed')).toBe(true)
    expect(legalMonitoringTakesState({ state: 'failed' }, 'off')).toBe(true)
  })
})
