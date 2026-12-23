import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  budgetQuery,
  copyBudget,
  removeBudgetLine,
  saveBudgetLine,
} from '../../api/budget.ts'
import type { Cents, Month } from '../../domain/types.ts'
import { useWorkspace } from '../../shell/session.tsx'

export function useBudget(month: Month) {
  const queryClient = useQueryClient()
  const workspaceId = useWorkspace().id
  const query = useQuery(budgetQuery(workspaceId, month))
  const onSuccess = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: [workspaceId] }),
      queryClient.invalidateQueries({ queryKey: ['notifications'] }),
    ])

  const save = useMutation({
    mutationFn: ({
      categoryId,
      plannedCents,
    }: {
      categoryId: string
      plannedCents: Cents
    }) => saveBudgetLine(workspaceId, month, categoryId, plannedCents),
    onSuccess,
  })
  const remove = useMutation({
    mutationFn: (categoryId: string) =>
      removeBudgetLine(workspaceId, month, categoryId),
    onSuccess,
  })
  const copy = useMutation({
    mutationFn: () => copyBudget(workspaceId, month),
    onSuccess,
  })

  return { copy, query, remove, save: save.mutateAsync }
}
