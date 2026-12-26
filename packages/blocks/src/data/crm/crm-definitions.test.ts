import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import {
  initialCollectionState,
  nextCollectionState,
} from '@tc96/patterns/collection/core'
import { crm1Definition } from './crm-1/crm-1-definition'
import { crm2Definition } from './crm-2/crm-2-definition'
import {
  activeCrmLeadsStageOf,
  crmLeadRowOf,
  crmLeadsCatalogsOf,
} from './crm-2/crm-2-options'
import type { CrmLead, CrmLeadsStage } from './crm-2/types'

const lead = (fields: Partial<CrmLead>): CrmLead => ({
  archived: false,
  contact: null,
  id: 'l1',
  kind: 'person',
  nextAction: null,
  nextActionAt: null,
  origin: 'website',
  ownerId: null,
  relatedCounts: { comment: 0, document: 0, task: 0 },
  stageId: 'novo',
  status: 'open',
  summary: null,
  tagIds: [],
  title: 'Lead',
  valueCents: null,
  ...fields,
})

const stages: CrmLeadsStage[] = [
  { id: 'novo', label: 'Novo' },
  { id: 'proposta', label: 'Proposta' },
  { id: 'antigo', inactive: true, label: 'Antigo' },
  { id: 'parado', inactive: true, label: 'Parado' },
]

describe('crm definitions', () => {
  it('stay React-free across their module graph', () => {
    for (const file of [
      './crm-1/crm-1-definition.ts',
      './crm-1/crm-1-options.ts',
      './crm-1/types.ts',
      './crm-2/crm-2-definition.ts',
      './crm-2/crm-2-options.ts',
      './crm-2/types.ts',
      './shared/types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /^import (?!type )[^;]*from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/m,
      )
    }
  })

  it('repeat the vocabulary property labels they cannot import', () => {
    const widen = (value: unknown): unknown => value
    const { columns, filters } = crm2Definition.labels
    expect(
      widen([
        columns.owner,
        columns.stage,
        columns.kind,
        filters.tags,
        columns.nextActionAt,
      ]),
    ).toEqual([
      propertyLabels.owner,
      propertyLabels.stage,
      propertyLabels.type,
      propertyLabels.tags,
      propertyLabels.dueDate,
    ])
    const { kind, stage } = crm1Definition.labels.columns
    expect(widen(crm1Definition.texts.owner)).toBe(propertyLabels.owner)
    expect(widen([kind, stage])).toEqual([
      propertyLabels.type,
      propertyLabels.stage,
    ])
    expect(widen(crm1Definition.labels.filters.tags)).toBe(propertyLabels.tags)
    expect(widen(crm1Definition.labels.options.lead)).toEqual({
      lost: stateLabels.lost,
      open: stateLabels.open,
      won: stateLabels.won,
    })
  })

  it('opens the contacts on the table with everyone and groups the board by stage', () => {
    const start = initialCollectionState(crm1Definition)
    expect(start.layout).toBe('datatable')
    expect(start.view).toBeNull()
    const board = nextCollectionState(crm1Definition, start, {
      layout: 'kanban',
      type: 'layout',
    })
    expect(board.groupBy).toBe('stage')
  })

  it('opens the leads on the board by stage and groups it by stage when entered without a grouping', () => {
    const start = initialCollectionState(crm2Definition)
    expect(start.layout).toBe('kanban')
    expect(start.groupBy).toBe('stage')
    const list = nextCollectionState(crm2Definition, start, {
      layout: 'list',
      type: 'layout',
    })
    const back = nextCollectionState(
      crm2Definition,
      { ...list, groupBy: null },
      { layout: 'kanban', type: 'layout' },
    )
    expect(back.groupBy).toBe('stage')
  })
})

describe('crmLeadRowOf', () => {
  it('lets only an editable, open and unarchived lead move', () => {
    expect(crmLeadRowOf(lead({})).movable).toBe(true)
    expect(crmLeadRowOf(lead({ editable: false })).movable).toBe(false)
    expect(crmLeadRowOf(lead({ status: 'won' })).movable).toBe(false)
    expect(crmLeadRowOf(lead({ archived: true })).movable).toBe(false)
  })
})

describe('activeCrmLeadsStageOf', () => {
  it('finds an active stage only', () => {
    expect(activeCrmLeadsStageOf(stages, 'proposta')?.label).toBe('Proposta')
    expect(activeCrmLeadsStageOf(stages, 'antigo')).toBeUndefined()
    expect(activeCrmLeadsStageOf(stages, null)).toBeUndefined()
  })
})

describe('crmLeadsCatalogsOf', () => {
  it('draws a column per active stage, per inactive stage holding a lead and per owner or origin holding one, and offers only the active stages', () => {
    const catalogs = crmLeadsCatalogsOf({
      leads: [
        lead({ ownerId: 'ana', stageId: 'antigo' }),
        lead({ id: 'l2', origin: 'referral' }),
      ],
      origins: crm2Definition.labels.options.origin,
      owners: [
        { id: 'ana', label: 'Ana' },
        { id: 'rui', label: 'Rui' },
      ],
      stages,
      tags: [],
    })
    expect(catalogs.stageColumns.map((stage) => stage.id)).toEqual([
      'novo',
      'proposta',
      'antigo',
    ])
    expect(catalogs.stages.map((stage) => stage.id)).toEqual([
      'novo',
      'proposta',
    ])
    expect(catalogs.ownerColumns).toEqual([{ id: 'ana', label: 'Ana' }])
    expect(catalogs.owners).toHaveLength(2)
    expect(catalogs.originColumns).toEqual([
      { id: 'referral', label: 'Referral' },
      { id: 'website', label: 'Website' },
    ])
  })
})
