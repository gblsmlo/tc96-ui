import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  contribute,
  createGoal,
  deleteContribution,
  deleteGoal,
  type GoalDetails,
  goalsQuery,
  type NewContribution,
  updateGoal,
} from '../../api/goals.ts'
import { useWorkspace } from '../../shell/session.tsx'

export function useGoals() {
  const queryClient = useQueryClient()
  const workspaceId = useWorkspace().id
  const query = useQuery(goalsQuery(workspaceId))
  const onSuccess = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: [workspaceId] }),
      queryClient.invalidateQueries({ queryKey: ['notifications'] }),
    ])

  const create = useMutation({
    mutationFn: (details: GoalDetails) => createGoal(workspaceId, details),
    onSuccess,
  })
  const edit = useMutation({
    mutationFn: ({ details, id }: { details: GoalDetails; id: string }) =>
      updateGoal(workspaceId, id, details),
    onSuccess,
  })
  const remove = useMutation({
    mutationFn: (id: string) => deleteGoal(workspaceId, id),
    onSuccess,
  })
  const add = useMutation({
    mutationFn: ({
      contribution,
      goalId,
    }: {
      contribution: NewContribution
      goalId: string
    }) => contribute(workspaceId, goalId, contribution),
    onSuccess,
  })
  const removeContribution = useMutation({
    mutationFn: ({ goalId, id }: { goalId: string; id: string }) =>
      deleteContribution(workspaceId, goalId, id),
    onSuccess,
  })

  return {
    add: add.mutateAsync,
    create: create.mutateAsync,
    edit: edit.mutateAsync,
    query,
    remove,
    removeContribution,
  }
}
