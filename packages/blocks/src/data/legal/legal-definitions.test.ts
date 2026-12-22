import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import {
  emptyValueLabels,
  propertyLabels,
  stateLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import {
  initialCollectionState,
  nextCollectionState,
} from '@tc96/patterns/collection/core'
import { legal1Definition } from './legal-1/legal-1-definition'
import { legal2Definition } from './legal-2/legal-2-definition'
import { legal3Definition } from './legal-3/legal-3-definition'
import { legal4Definition } from './legal-4/legal-4-definition'
import { legal5Definition } from './legal-5/legal-5-definition'
import { legal6Definition } from './legal-6/legal-6-definition'
import { legal7Definition } from './legal-7/legal-7-definition'
import { legalStatusLabels, legalTerms } from './shared/legal-labels'
import {
  legalMatterTakesPhase,
  legalMonitoringTakesState,
} from './shared/legal-options'

const definitions = {
  'legal-1': legal1Definition,
  'legal-2': legal2Definition,
  'legal-3': legal3Definition,
  'legal-4': legal4Definition,
  'legal-5': legal5Definition,
  'legal-6': legal6Definition,
  'legal-7': legal7Definition,
}

describe('legal definitions', () => {
  it('stay React-free across its module graph', () => {
    for (const file of [
      ...Object.keys(definitions).map(
        (name) => `./${name}/${name}-definition.ts`,
      ),
      './shared/legal-options.ts',
      './shared/legal-labels.ts',
      './shared/types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeat the vocabulary labels it cannot import', () => {
    const widen = (value: object): unknown => value
    const { situation: _situation, ...terms } = legalTerms
    expect(widen(terms)).toEqual({
      amount: propertyLabels.amount,
      client: propertyLabels.client,
      contract: propertyLabels.contract,
      dueDate: propertyLabels.dueDate,
      lawsuit: propertyLabels.lawsuit,
      matter: propertyLabels.matter,
      noLawsuit: emptyValueLabels.display(propertyLabels.lawsuit),
      owner: propertyLabels.owner,
      phase: propertyLabels.phase,
      status: propertyLabels.status,
      tags: propertyLabels.tags,
      type: propertyLabels.type,
      unassigned: emptyValueLabels.display(propertyLabels.owner),
    })
    expect(widen(legalStatusLabels)).toEqual({
      clients: {
        active: stateLabels.active,
        defaulting: stateLabels.defaulting,
        inactive: stateLabels.inactive,
        prospect: stateLabels.prospect,
      },
      contracts: {
        draft: stateLabels.draft,
        expired: stateLabels.expired,
        review: statusLabels['in-review'],
        signed: stateLabels.signed,
      },
      deadlines: {
        cancelled: statusLabels.canceled,
        done: statusLabels.done,
        drafting: stateLabels.drafting,
        filed: stateLabels.filed,
        missed: stateLabels.lost,
        no_action: stateLabels.noAction,
        open: stateLabels.open,
        proposed: stateLabels.proposed,
      },
      fees: { active: stateLabels.active, closed: stateLabels.closed },
      monitoring: {
        active: stateLabels.active,
        failed: stateLabels.failed,
        off: stateLabels.off,
      },
    })
  })

  it('group every Kanban by stage when entered without a grouping', () => {
    for (const [name, view] of Object.entries(definitions)) {
      if (!('kanban' in view.layouts)) continue
      const start = initialCollectionState(view)
      const next = nextCollectionState(view, start, {
        layout: 'kanban',
        type: 'layout',
      })
      expect([name, next.groupBy]).toEqual([name, 'stage'])
    }
  })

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
