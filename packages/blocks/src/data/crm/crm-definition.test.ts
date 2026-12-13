import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import {
  initialCollectionState,
  nextCollectionState,
} from '@tc96/patterns/collection/core'
import {
  crmCompaniesDefinition,
  crmPeopleDefinition,
} from './crm-contacts-definition'
import { crmLeadsDefinition } from './crm-leads-definition'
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
      './crm-contacts-definition.ts',
      './crm-leads-definition.ts',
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
    const { columns } = crmLeadsDefinition.labels
    expect(
      widen([columns.owner, columns.stage, columns.tags, columns.nextActionAt]),
    ).toEqual([
      propertyLabels.owner,
      propertyLabels.stage,
      propertyLabels.tags,
      propertyLabels.dueDate,
    ])
    expect(widen(crmPeopleDefinition.labels.columns.tags)).toBe(
      propertyLabels.tags,
    )
    expect(widen(crmCompaniesDefinition.labels.columns.tags)).toBe(
      propertyLabels.tags,
    )
    for (const contacts of [crmPeopleDefinition, crmCompaniesDefinition]) {
      expect(widen(contacts.labels.filters.tags)).toBe(propertyLabels.tags)
      expect(widen(contacts.labels.options.lead.open)).toBe(stateLabels.open)
    }
  })

  it('opens the leads on the board by stage and groups it by stage when entered without a grouping', () => {
    const start = initialCollectionState(crmLeadsDefinition)
    expect(start.layout).toBe('kanban')
    expect(start.groupBy).toBe('stage')
    const table = nextCollectionState(crmLeadsDefinition, start, {
      layout: 'datatable',
      type: 'layout',
    })
    const back = nextCollectionState(
      crmLeadsDefinition,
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
      origins: crmLeadsDefinition.labels.options.origin,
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
