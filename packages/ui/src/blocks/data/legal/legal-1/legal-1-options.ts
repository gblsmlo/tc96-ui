import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type {
  Legal1Archived,
  Legal1ClientStatus,
  Legal1Context,
  Legal1ContractStatus,
  Legal1DeadlineStatus,
  Legal1FeeStatus,
  Legal1GroupBy,
  Legal1MatterKind,
  Legal1Mode,
  Legal1MonitoringState,
  Legal1Pole,
  Legal1Situation,
} from './types'

export const legal1Contexts: readonly Legal1Context[] = [
  'matters',
  'deadlines',
  'publications',
  'monitoring',
  'contracts',
  'fees',
  'clients',
]

export const legal1Modes: readonly Legal1Mode[] = ['table', 'kanban']

export const legal1Groupings: readonly Legal1GroupBy[] = [
  'stage',
  'kind',
  'owner',
]

export const legal1MatterKinds: readonly Legal1MatterKind[] = [
  'lawsuit',
  'matter',
]

export const legal1Poles: readonly Legal1Pole[] = [
  'plaintiff',
  'defendant',
  'third_party',
]

export const legal1SituationChoices: readonly Legal1Situation[] = [
  'closed',
  'all',
]

export const legal1SituationOptions: readonly Legal1Situation[] = [
  'active',
  ...legal1SituationChoices,
]

export const legal1ArchivedChoices: readonly Legal1Archived[] = [
  'include',
  'only',
]

export const legal1ArchivedOptions: readonly Legal1Archived[] = [
  'exclude',
  ...legal1ArchivedChoices,
]

export const legal1DeadlineStatuses: readonly Legal1DeadlineStatus[] = [
  'proposed',
  'open',
  'drafting',
  'filed',
  'done',
  'missed',
  'no_action',
  'cancelled',
]

export const legal1DeadlineStatusAppearance =
  defineStatusAppearance<Legal1DeadlineStatus>({
    cancelled: 'canceled',
    done: 'done',
    drafting: 'in-progress',
    filed: 'done',
    missed: 'blocked',
    no_action: 'canceled',
    open: 'todo',
    proposed: 'backlog',
  })

export const legal1ContractStatuses: readonly Legal1ContractStatus[] = [
  'draft',
  'review',
  'signed',
  'expired',
]

export const legal1ContractStatusAppearance =
  defineStatusAppearance<Legal1ContractStatus>({
    draft: 'backlog',
    expired: 'blocked',
    review: 'in-review',
    signed: 'done',
  })

export const legal1ClientStatuses: readonly Legal1ClientStatus[] = [
  'prospect',
  'active',
  'defaulting',
  'inactive',
]

export const legal1ClientStatusAppearance =
  defineStatusAppearance<Legal1ClientStatus>({
    active: 'in-progress',
    defaulting: 'blocked',
    inactive: 'canceled',
    prospect: 'backlog',
  })

export const legal1FeeStatuses: readonly Legal1FeeStatus[] = [
  'active',
  'closed',
]

export const legal1FeeStatusAppearance =
  defineStatusAppearance<Legal1FeeStatus>({
    active: 'in-progress',
    closed: 'done',
  })

export const legal1MonitoringStates: readonly Legal1MonitoringState[] = [
  'active',
  'failed',
  'off',
]

export const legal1MonitoringStateAppearance =
  defineStatusAppearance<Legal1MonitoringState>({
    active: 'in-progress',
    failed: 'blocked',
    off: 'canceled',
  })

export const pickLegal1 = <TValue extends string>(
  values: readonly TValue[],
  value: string | null,
): TValue | null => values.find((item) => item === value) ?? null
