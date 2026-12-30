import { describe, expect, it } from 'bun:test'
import { crm2Definition } from './crm-2/crm-2-definition'
import {
  activeCrmLeadsStageOf,
  crmLeadRowOf,
  crmLeadsCatalogsOf,
} from './crm-2/crm-2-options'
import type { CrmLead, CrmLeadsStage } from './crm-2/types'

const lead = (fields: Partial<CrmLead>): CrmLead => ({
  archived: false,
  closeDate: null,
  company: null,
  contact: null,
  id: 'l1',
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
