import type { StatusCategory } from '@tc96/primitives/lib/vocabulary'
import type { DataCollectionPerson } from '../../shared/collection/types'
import type { CrmPartyKind, CrmRelatedCounts } from '../shared/types'

export type CrmLeadsSort = 'created' | 'next-action' | 'updated' | 'value'

export type CrmLeadsOrigin =
  | 'event'
  | 'existing-client'
  | 'other'
  | 'paid-ads'
  | 'referral'
  | 'social-media'
  | 'website'

export type CrmLeadsArchived = 'include' | 'only'

export type CrmLeadsStatus = 'lost' | 'open' | 'won'

export type CrmLeadsPerson = DataCollectionPerson

export interface CrmLeadsOption {
  id: string
  label: string
}

export interface CrmLeadsStage extends CrmLeadsOption {
  inactive?: boolean
  category?: StatusCategory
}

export interface CrmLead {
  archived: boolean
  contact: string | null
  editable?: boolean
  id: string
  /** Whether the lead is a person or a company. */
  kind: CrmPartyKind
  nextAction: string | null
  nextActionAt: string | null
  nextActionOverdue?: boolean
  origin: CrmLeadsOrigin
  ownerId: string | null
  /** How many comments, documents and tasks the lead has. */
  relatedCounts: CrmRelatedCounts
  stageId: string
  status: CrmLeadsStatus
  /** What the lead is about, shown on the card in up to two lines. */
  summary: string | null
  tagIds: string[]
  title: string
  valueCents: number | null
}

/** A lead plus the rule `crmLeadRowOf` derives, because `moveWhen` and `when` read boolean fields only. */
export interface CrmLeadRow extends CrmLead {
  /** The lead may change stage: editable, open and not archived. */
  readonly movable: boolean
}

export interface CrmLeadsPartsOptions {
  /** ISO currency code of the amounts. */
  readonly currency: string
  /** The people the Owner avatar of the card offers. */
  readonly owners: readonly CrmLeadsPerson[]
  /** The stage catalog with its category and whether it is inactive: the Etapa cell offers the active stages and the current one. */
  readonly stages: readonly CrmLeadsStage[]
  /** Total value of each stage, shown in its column header instead of the sum of the column's leads. */
  readonly stageValues?: Readonly<Partial<Record<string, number>>>
  /** Shows the notice that some stages hold only their first leads, above the board. */
  readonly boardHasMore: boolean
}
