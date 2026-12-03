import type {
  CrmLead,
  CrmLeadsArchived,
  CrmLeadsGroupBy,
  CrmLeadsMode,
  CrmLeadsOrigin,
  CrmLeadsSort,
  CrmLeadsStage,
  CrmLeadsView,
} from './types'

export const crmLeadsModes: readonly CrmLeadsMode[] = ['kanban', 'table']

export const crmLeadsViews: readonly CrmLeadsView[] = ['all']

export const crmLeadsGroupings: readonly CrmLeadsGroupBy[] = [
  'stage',
  'owner',
  'origin',
]

export const crmLeadsSorts: readonly CrmLeadsSort[] = [
  'created',
  'updated',
  'next-action',
  'value',
]

export const crmLeadsOrigins: readonly CrmLeadsOrigin[] = [
  'referral',
  'website',
  'social-media',
  'paid-ads',
  'event',
  'existing-client',
  'other',
]

export const crmLeadsArchivedChoices: readonly CrmLeadsArchived[] = [
  'exclude',
  'include',
  'only',
]

export const canEditCrmLead = (lead: CrmLead) => lead.editable !== false

export const canMoveCrmLead = (lead: CrmLead) =>
  canEditCrmLead(lead) && lead.status === 'open' && !lead.archived

export const canArchiveCrmLead = (lead: CrmLead) =>
  canEditCrmLead(lead) && !lead.archived

export const activeCrmLeadsStages = (stages: readonly CrmLeadsStage[]) =>
  stages.filter((stage) => !stage.inactive)
