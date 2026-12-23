import { queryOptions } from '@tanstack/react-query'
import type {
  Account,
  Cents,
  Contribution,
  Day,
  Goal,
  GoalProgress,
} from '../domain/types.ts'
import { request, send } from './http.ts'

export interface GoalOverview extends Goal {
  progress: GoalProgress
}

export interface GoalList {
  /** Archived ones included: they still name the contributions they hold. */
  accounts: Account[]
  /** Active and late first, by due date; the reached ones at the end. */
  goals: GoalOverview[]
}

export type GoalDetails = Pick<Goal, 'dueOn' | 'name' | 'targetCents'>

export interface NewContribution {
  accountId: string
  amountCents: Cents
  date: Day
  personId: string
}

const pathOf = (workspaceId: string) =>
  `/api/workspaces/${workspaceId}/goals` as const

export const goalsQuery = (workspaceId: string) =>
  queryOptions({
    queryFn: ({ signal }) => request<GoalList>(pathOf(workspaceId), { signal }),
    queryKey: [workspaceId, 'goals'],
  })

export const createGoal = (workspaceId: string, details: GoalDetails) =>
  send<Goal>('POST', pathOf(workspaceId), details)

export const updateGoal = (
  workspaceId: string,
  goalId: string,
  details: GoalDetails,
) => send<Goal>('PATCH', `${pathOf(workspaceId)}/${goalId}`, details)

export const deleteGoal = (workspaceId: string, goalId: string) =>
  send<null>('DELETE', `${pathOf(workspaceId)}/${goalId}`)

export const contribute = (
  workspaceId: string,
  goalId: string,
  contribution: NewContribution,
) =>
  send<Contribution>(
    'POST',
    `${pathOf(workspaceId)}/${goalId}/contributions`,
    contribution,
  )

export const deleteContribution = (
  workspaceId: string,
  goalId: string,
  contributionId: string,
) =>
  send<null>(
    'DELETE',
    `${pathOf(workspaceId)}/${goalId}/contributions/${contributionId}`,
  )
