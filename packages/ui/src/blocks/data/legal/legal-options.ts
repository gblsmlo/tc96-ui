import type {
  LegalArchived,
  LegalArea,
  LegalBillingModel,
  LegalClientKind,
  LegalClientStatus,
  LegalClientView,
  LegalContext,
  LegalContractStatus,
  LegalContractType,
  LegalDeadlineStatus,
  LegalDeadlineView,
  LegalFeeStatus,
  LegalMatter,
  LegalMatterKind,
  LegalMatterView,
  LegalMonitoring,
  LegalMonitoringState,
  LegalMonitoringView,
  LegalPhase,
  LegalPole,
  LegalPublicationView,
  LegalSituation,
} from './types'

export const legalContexts: readonly LegalContext[] = [
  'matters',
  'deadlines',
  'publications',
  'monitoring',
  'contracts',
  'fees',
  'clients',
]

export const legalMatterKinds = [
  'lawsuit',
  'matter',
] as const satisfies readonly LegalMatterKind[]

export const legalAreas = [
  'civil',
  'consumer',
  'corporate',
  'labor',
  'tax',
] as const satisfies readonly LegalArea[]

export const legalPoles = [
  'plaintiff',
  'defendant',
  'third_party',
] as const satisfies readonly LegalPole[]

export const legalSituationChoices = [
  'closed',
  'all',
] as const satisfies readonly LegalSituation[]

export const legalArchivedChoices = [
  'include',
  'only',
] as const satisfies readonly LegalArchived[]

export const legalDeadlineStatuses = [
  'proposed',
  'open',
  'drafting',
  'filed',
  'done',
  'missed',
  'no_action',
  'cancelled',
] as const satisfies readonly LegalDeadlineStatus[]

export const legalContractStatuses = [
  'draft',
  'review',
  'signed',
  'expired',
] as const satisfies readonly LegalContractStatus[]

export const legalContractTypes = [
  'fees',
  'lease',
  'nda',
  'partnership',
  'services',
] as const satisfies readonly LegalContractType[]

export const legalClientStatuses = [
  'prospect',
  'active',
  'defaulting',
  'inactive',
] as const satisfies readonly LegalClientStatus[]

export const legalClientKinds = [
  'company',
  'person',
] as const satisfies readonly LegalClientKind[]

export const legalFeeStatuses = [
  'active',
  'closed',
] as const satisfies readonly LegalFeeStatus[]

export const legalBillingModels = [
  'contingency',
  'fixed',
  'hourly',
  'other',
  'subscription',
] as const satisfies readonly LegalBillingModel[]

export const legalMonitoringStates = [
  'active',
  'failed',
  'off',
] as const satisfies readonly LegalMonitoringState[]

export const legalMatterViews = [
  'all',
  'matter',
  'lawsuit',
] as const satisfies readonly LegalMatterView[]

export const legalDeadlineViews = [
  'mine',
  'overdue',
  'today',
  'week',
  'unassigned',
  'all',
  'proposed',
  'awaiting-closure',
] as const satisfies readonly LegalDeadlineView[]

export const legalPublicationViews = [
  'all',
  'unlinked',
  'linked',
] as const satisfies readonly LegalPublicationView[]

export const legalMonitoringViews = [
  'all',
  'failed',
  'unread',
] as const satisfies readonly LegalMonitoringView[]

export const legalClientViews = [
  'all',
  'company',
  'person',
] as const satisfies readonly LegalClientView[]

export const legalMatterTakesPhase = (
  matter: Pick<LegalMatter, 'kind'>,
  phase: Pick<LegalPhase, 'kind'>,
) => !phase.kind || phase.kind === matter.kind

export const legalMonitoringTakesState = (
  monitoring: Pick<LegalMonitoring, 'state'>,
  state: string,
) => state !== 'failed' || monitoring.state === 'failed'
