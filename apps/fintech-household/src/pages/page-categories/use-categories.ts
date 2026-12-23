import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { categoriesQuery } from '../../api/settings.ts'
import { useWorkspace } from '../../shell/session.tsx'

export function useCategories() {
  const queryClient = useQueryClient()
  const workspace = useWorkspace()
  const query = useQuery(categoriesQuery(workspace.id))
  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: [workspace.id] })
  const write = useMutation({
    mutationFn: (run: () => Promise<unknown>) => run(),
    onSuccess: invalidate,
  })

  return {
    categories: query.data,
    change: write.mutate,
    error: write.error,
    loading: query.isPending,
    retry: () => void query.refetch(),
    save: async (run: () => Promise<unknown>) => {
      await run()
      await invalidate()
    },
    workspace,
  }
}
