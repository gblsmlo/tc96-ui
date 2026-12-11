import { describe, expect, it } from 'bun:test'
import { readdirSync, readFileSync } from 'node:fs'
import {
  emptyValueLabels,
  propertyLabels,
  stateLabels,
  statusLabels,
} from '@tc96/ui/lib/vocabulary'
import {
  initialCollectionViewState,
  nextCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import { legalStatusLabels, legalTerms } from './labels'
import {
  legalMatterTakesPhase,
  legalMonitoringTakesState,
} from './legal-options'
import { legalViews } from './legal-views'

describe('legalViews', () => {
  it('stays React-free across its module graph', () => {
    const contexts = readdirSync(new URL('./contexts', import.meta.url)).map(
      (file) => `./contexts/${file}`,
    )
    for (const file of [
      ...contexts,
      './legal-views.ts',
      './legal-options.ts',
      './labels.ts',
      './types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary labels it cannot import', () => {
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

  it('groups every Kanban by stage when entered without a grouping', () => {
    for (const [context, view] of Object.entries(legalViews)) {
      if (!('kanban' in view.layouts)) continue
      const start = initialCollectionViewState(view)
      const next = nextCollectionViewState(view, start, {
        layout: 'kanban',
        type: 'layout',
      })
      expect([context, next.groupBy]).toEqual([context, 'stage'])
    }
  })

  it('offers a matter only the phases of its kind and failed only to failed monitorings', () => {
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
