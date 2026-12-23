import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  type PreferenceChange,
  preferencesQuery,
  savePreference,
} from '../../api/settings.ts'
import { useSession } from '../../shell/session.tsx'

export function useNotificationSettings() {
  const queryClient = useQueryClient()
  const { workspaceId } = useSession()
  const { queryKey } = preferencesQuery(workspaceId)
  const query = useQuery(preferencesQuery(workspaceId))
  const save = useMutation({
    mutationFn: savePreference,
    onMutate: async ({ channel, enabled, event }: PreferenceChange) => {
      await queryClient.cancelQueries({ queryKey })
      queryClient.setQueryData(
        queryKey,
        (current) =>
          current && {
            ...current,
            [event]: { ...current[event], [channel]: enabled },
          },
      )
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  })

  return {
    change: save.mutate,
    error: save.error,
    loading: query.isPending,
    preferences: query.data,
    retry: () => void query.refetch(),
  }
}
