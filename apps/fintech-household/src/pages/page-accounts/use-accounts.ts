import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  type AccountDetails,
  accountsQuery,
  createAccount,
  updateAccount,
} from '../../api/accounts.ts'
import { useWorkspace } from '../../shell/session.tsx'

export function useAccounts() {
  const queryClient = useQueryClient()
  const workspaceId = useWorkspace().id
  const query = useQuery(accountsQuery(workspaceId))
  const onSuccess = () =>
    queryClient.invalidateQueries({ queryKey: [workspaceId] })

  const create = useMutation({
    mutationFn: (details: AccountDetails) =>
      createAccount(workspaceId, details),
    onSuccess,
  })
  const edit = useMutation({
    mutationFn: ({ details, id }: { details: AccountDetails; id: string }) =>
      updateAccount(workspaceId, id, details),
    onSuccess,
  })
  const archive = useMutation({
    mutationFn: (id: string) =>
      updateAccount(workspaceId, id, { archived: true }),
    onSuccess,
  })
  const restore = useMutation({
    mutationFn: (id: string) =>
      updateAccount(workspaceId, id, { archived: false }),
    onSuccess,
  })

  return {
    archive,
    create: create.mutateAsync,
    edit: edit.mutateAsync,
    query,
    restore,
  }
}
