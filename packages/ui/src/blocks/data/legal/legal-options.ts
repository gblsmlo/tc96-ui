import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type {
  LegalArchived,
  LegalClientStatus,
  LegalContext,
  LegalContractStatus,
  LegalDeadlineStatus,
  LegalFeeStatus,
  LegalGroupBy,
  LegalMatterKind,
  LegalMode,
  LegalMonitoringState,
  LegalPole,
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

export const legalModes: readonly LegalMode[] = ['table', 'kanban']

export const legalGroupings: readonly LegalGroupBy[] = [
  'stage',
  'kind',
  'owner',
]

export const legalMatterKinds: readonly LegalMatterKind[] = [
  'lawsuit',
  'matter',
]

export const legalPoles: readonly LegalPole[] = [
  'plaintiff',
  'defendant',
  'third_party',
]

export const legalSituationChoices: readonly LegalSituation[] = [
  'closed',
  'all',
]

export const legalSituationOptions: readonly LegalSituation[] = [
  'active',
  ...legalSituationChoices,
]

export const legalArchivedChoices: readonly LegalArchived[] = [
  'include',
  'only',
]

export const legalArchivedOptions: readonly LegalArchived[] = [
  'exclude',
  ...legalArchivedChoices,
]

export const legalDeadlineStatuses: readonly LegalDeadlineStatus[] = [
  'proposed',
  'open',
  'drafting',
  'filed',
  'done',
  'missed',
  'no_action',
  'cancelled',
]

export const legalDeadlineStatusAppearance =
  defineStatusAppearance<LegalDeadlineStatus>({
    cancelled: 'canceled',
    done: 'done',
    drafting: 'in-progress',
    filed: 'done',
    missed: 'blocked',
    no_action: 'canceled',
    open: 'todo',
    proposed: 'backlog',
  })

export const legalContractStatuses: readonly LegalContractStatus[] = [
  'draft',
  'review',
  'signed',
  'expired',
]

export const legalContractStatusAppearance =
  defineStatusAppearance<LegalContractStatus>({
    draft: 'backlog',
    expired: 'blocked',
    review: 'in-review',
    signed: 'done',
  })

export const legalClientStatuses: readonly LegalClientStatus[] = [
  'prospect',
  'active',
  'defaulting',
  'inactive',
]

export const legalClientStatusAppearance =
  defineStatusAppearance<LegalClientStatus>({
    active: 'in-progress',
    defaulting: 'blocked',
    inactive: 'canceled',
    prospect: 'backlog',
  })

export const legalFeeStatuses: readonly LegalFeeStatus[] = ['active', 'closed']

export const legalFeeStatusAppearance = defineStatusAppearance<LegalFeeStatus>({
  active: 'in-progress',
  closed: 'done',
})

export const legalMonitoringStates: readonly LegalMonitoringState[] = [
  'active',
  'failed',
  'off',
]

export const legalMonitoringStateAppearance =
  defineStatusAppearance<LegalMonitoringState>({
    active: 'in-progress',
    failed: 'blocked',
    off: 'canceled',
  })

export const pickLegal = <TValue extends string>(
  values: readonly TValue[],
  value: string | null,
): TValue | null => values.find((item) => item === value) ?? null
