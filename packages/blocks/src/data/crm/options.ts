import type {
  CrmContactsArchived,
  CrmContactsLeadStatus,
  CrmContactsSort,
  CrmContactsVariant,
  CrmLead,
  CrmLeadRow,
  CrmLeadsArchived,
  CrmLeadsOption,
  CrmLeadsOrigin,
  CrmLeadsPerson,
  CrmLeadsSort,
  CrmLeadsStage,
} from './types'

export const crmContactsVariants = [
  'people',
  'companies',
] as const satisfies readonly CrmContactsVariant[]

export const crmContactsSorts = [
  'name',
  'created',
] as const satisfies readonly CrmContactsSort[]

export const crmContactsArchivedChoices = [
  'include',
  'only',
] as const satisfies readonly CrmContactsArchived[]

export const crmContactsLeadStatuses = [
  'open',
  'won',
  'lost',
] as const satisfies readonly CrmContactsLeadStatus[]

export const crmLeadsSorts = [
  'created',
  'updated',
  'next-action',
  'value',
] as const satisfies readonly CrmLeadsSort[]

export const crmLeadsOrigins = [
  'referral',
  'website',
  'social-media',
  'paid-ads',
  'event',
  'existing-client',
  'other',
] as const satisfies readonly CrmLeadsOrigin[]

export const crmLeadsArchivedChoices = [
  'include',
  'only',
] as const satisfies readonly CrmLeadsArchived[]

export const canEditCrmLead = (lead: CrmLead) => lead.editable !== false

export const canMoveCrmLead = (lead: CrmLead) =>
  canEditCrmLead(lead) && lead.status === 'open' && !lead.archived

export const crmLeadRowOf = (lead: CrmLead): CrmLeadRow => ({
  ...lead,
  movable: canMoveCrmLead(lead),
})

export const activeCrmLeadsStages = (stages: readonly CrmLeadsStage[]) =>
  stages.filter((stage) => !stage.inactive)

export const activeCrmLeadsStageOf = (
  stages: readonly CrmLeadsStage[],
  stageId: string | null,
) => stages.find((stage) => stage.id === stageId && !stage.inactive)

export interface CrmLeadsCatalogInput {
  readonly leads: readonly CrmLead[]
  readonly origins: Readonly<Record<CrmLeadsOrigin, string>>
  readonly owners: readonly CrmLeadsPerson[]
  readonly stages: readonly CrmLeadsStage[]
  readonly tags: readonly CrmLeadsOption[]
}

/** The catalogs `crmLeadsDefinition` names. The filters and the bulk actions offer the active stages and every owner; the board draws a column per active stage, per inactive stage that still holds a lead, and per owner or origin that holds one. */
export function crmLeadsCatalogsOf({
  leads,
  origins,
  owners,
  stages,
  tags,
}: CrmLeadsCatalogInput) {
  const holds = (match: (lead: CrmLead) => boolean) => leads.some(match)
  const optionOf = ({ id, label }: CrmLeadsOption) => ({
    id,
    label,
  })
  return {
    originColumns: crmLeadsOrigins
      .filter((origin) => holds((lead) => lead.origin === origin))
      .map((origin) => ({ id: origin, label: origins[origin] })),
    ownerColumns: owners
      .filter((owner) => holds((lead) => lead.ownerId === owner.id))
      .map(optionOf),
    owners,
    stageColumns: stages
      .filter(
        (stage) =>
          !stage.inactive || holds((lead) => lead.stageId === stage.id),
      )
      .map(optionOf),
    stages: activeCrmLeadsStages(stages).map(optionOf),
    tags,
  }
}
