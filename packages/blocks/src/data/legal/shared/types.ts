import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import type { DataCollectionPerson } from '../../shared/collection/types'

/** The props every legal block takes: the ones of `Collection`. */
export type LegalBlockProps<D extends CollectionDefinition> = Omit<
  CollectionProps<D, LegalPartsOptions>,
  'definition' | 'parts'
> & {
  /** Overrides the definition of the block, typically produced with `extendCollection`; the names the block reads come from it. */
  definition?: D
  /** Overrides the parts map of the block, typically produced with `defineCollectionParts` against `definition`. */
  parts?: CollectionParts<NoInfer<D>, LegalPartsOptions>
}

export type LegalTone = 'danger' | 'neutral' | 'warning'

export type LegalPerson = DataCollectionPerson

export interface LegalOption {
  id: string
  label: string
}

export interface LegalToneText {
  label: string
  tone: LegalTone
}

export interface LegalRecordBase {
  id: string
  readOnly?: boolean
  title: string
}

export type LegalMatterKind = 'lawsuit' | 'matter'

export type LegalArea = 'civil' | 'consumer' | 'corporate' | 'labor' | 'tax'

export type LegalPole = 'defendant' | 'plaintiff' | 'third_party'

export type LegalSituation = 'active' | 'all' | 'closed'

export type LegalArchived = 'exclude' | 'include' | 'only'

export interface LegalPhase extends LegalOption {
  group?: string
  kind?: LegalMatterKind
}

export interface LegalMatter extends LegalRecordBase {
  archived: boolean
  area: LegalArea | null
  clients: string[]
  court: string | null
  instance: string | null
  kind: LegalMatterKind
  nextDeadline: LegalToneText | null
  number: string | null
  ownerId: string | null
  phaseId: string
  pole: LegalPole | null
  tagIds: string[]
}

/** What a matter waits for: an overdue deadline, a publication to decide on or a hearing this week. */
export type LegalMatterPending = 'hearings' | 'overdue' | 'publications'

export type LegalMatterView = 'all' | 'lawsuit' | 'matter'

export type LegalDeadlineStatus =
  | 'cancelled'
  | 'done'
  | 'drafting'
  | 'filed'
  | 'missed'
  | 'no_action'
  | 'open'
  | 'proposed'

export interface LegalDeadline extends LegalRecordBase {
  clients: string[]
  daysLeft: LegalToneText | null
  fatalDate: string | null
  internalDate: string | null
  kind: string | null
  lawsuitTitle: string | null
  number: string | null
  ownerId: string | null
  status: LegalDeadlineStatus
}

export type LegalDeadlineView =
  | 'all'
  | 'awaiting-closure'
  | 'mine'
  | 'overdue'
  | 'proposed'
  | 'today'
  | 'unassigned'
  | 'week'

export type LegalContractType =
  'fees' | 'lease' | 'nda' | 'partnership' | 'services'

export type LegalContractStatus = 'draft' | 'expired' | 'review' | 'signed'

export interface LegalContract extends LegalRecordBase {
  amountCents: number | null
  clients: string[]
  code: string | null
  counterparty: string | null
  endsOn: string | null
  ownerId: string | null
  status: LegalContractStatus
  type: LegalContractType | null
}

export type LegalContractView = 'all'

export type LegalClientKind = 'company' | 'person'

export type LegalClientStatus =
  'active' | 'defaulting' | 'inactive' | 'prospect'

export interface LegalContact {
  email: string
  name: string
}

export interface LegalClient extends LegalRecordBase {
  activeCases: number
  clientSince: string | null
  contact: LegalContact | null
  contracts: number
  kind: LegalClientKind
  ownerId: string | null
  status: LegalClientStatus
}

export type LegalClientView = 'all' | 'company' | 'person'

export interface LegalPublication extends LegalRecordBase {
  availableOn: string | null
  excerpt: string
  lawsuitTitle: string | null
  lawyers: string[]
  number: string | null
  tribunal: string
  wait: string | null
}

export type LegalPublicationView = 'all' | 'linked' | 'unlinked'

export type LegalFeeStatus = 'active' | 'closed'

export type LegalBillingModel =
  'contingency' | 'fixed' | 'hourly' | 'other' | 'subscription'

export interface LegalFee extends LegalRecordBase {
  amountCents: number | null
  billingModel: LegalBillingModel | null
  clients: string[]
  ownerId: string | null
  status: LegalFeeStatus
}

export type LegalFeeView = 'all'

export type LegalMonitoringState = 'active' | 'failed' | 'off'

export interface LegalMonitoring extends LegalRecordBase {
  clients: string[]
  court: string | null
  lastCheckedAt: string | null
  lastError: string | null
  lastMovement: string | null
  number: string | null
  ownerId: string | null
  retryAt: string | null
  state: LegalMonitoringState
  unreadMovements: number
}

export type LegalMonitoringView = 'all' | 'failed' | 'unread'

export interface LegalPartsOptions {
  /** ISO currency code of the amounts. */
  readonly currency: string
  /** Every phase, whatever the view, so a matter's Fase picker offers the phases of its kind. */
  readonly phases: readonly LegalPhase[]
}
