import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import {
  initialCollectionViewState,
  nextCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import { crmCompaniesView, crmPeopleView } from './crm-contacts-view'
import { crmLeadsView } from './crm-leads-view'
import {
  activeCrmLeadsStageOf,
  crmLeadRowOf,
  crmLeadsCatalogsOf,
} from './options'
import type { CrmLead, CrmLeadsStage } from './types'

const lead = (fields: Partial<CrmLead>): CrmLead => ({
  archived: false,
  contact: null,
  id: 'l1',
  nextAction: null,
  nextActionAt: null,
  origin: 'website',
  ownerId: null,
  stageId: 'novo',
  status: 'open',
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
      './crm-contacts-view.ts',
      './crm-leads-view.ts',
      './crm-views.ts',
      './options.ts',
      './types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /^import (?!type )[^;]*from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/m,
      )
    }
  })

  it('repeat the vocabulary property labels they cannot import', () => {
    const widen = (value: unknown): unknown => value
    const { columns } = crmLeadsView.labels
    expect(
      widen([columns.owner, columns.stage, columns.tags, columns.nextActionAt]),
    ).toEqual([
      propertyLabels.owner,
      propertyLabels.stage,
      propertyLabels.tags,
      propertyLabels.dueDate,
    ])
    expect(widen(crmPeopleView.labels.columns.tags)).toBe(propertyLabels.tags)
    expect(widen(crmCompaniesView.labels.columns.tags)).toBe(
      propertyLabels.tags,
    )
  })

  it('opens the leads on the board by stage and groups it by stage when entered without a grouping', () => {
    const start = initialCollectionViewState(crmLeadsView)
    expect(start.layout).toBe('kanban')
    expect(start.groupBy).toBe('stage')
    const table = nextCollectionViewState(crmLeadsView, start, {
      layout: 'datatable',
      type: 'layout',
    })
    const back = nextCollectionViewState(
      crmLeadsView,
      { ...table, groupBy: null },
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
      origins: crmLeadsView.labels.options.origin,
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
      { id: 'referral', label: 'Indicação' },
      { id: 'website', label: 'Site' },
    ])
  })
})
