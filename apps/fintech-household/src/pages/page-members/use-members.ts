import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { membersQuery } from '../../api/settings.ts'
import { useSession } from '../../shell/session.tsx'

export function useMembers() {
  const queryClient = useQueryClient()
  const { organization, today, workspaceId } = useSession()
  const family = organization.kind === 'family'
  const query = useQuery({ ...membersQuery(workspaceId), enabled: family })
  // A role or a removed member also changes the session and what other pages answer.
  const invalidate = () => queryClient.invalidateQueries()
  const write = useMutation({
    mutationFn: (run: () => Promise<unknown>) => run(),
    onSuccess: invalidate,
  })

  return {
    change: write.mutate,
    data: query.data,
    error: write.error,
    family,
    loading: query.isPending,
    retry: () => void query.refetch(),
    today,
  }
}
