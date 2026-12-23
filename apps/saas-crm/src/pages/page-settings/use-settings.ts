import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { changeSettings, settingsQuery } from '../../api/settings.ts'

export function useSettings() {
  const queryClient = useQueryClient()
  const settings = useQuery(settingsQuery)
  const change = useMutation({
    mutationFn: changeSettings,
    onSuccess: (saved) =>
      queryClient.setQueryData(settingsQuery.queryKey, saved),
  })

  return {
    error: settings.isError && !settings.isFetching,
    retry: () => void settings.refetch(),
    save: change.mutate,
    saving: change.isPending,
    settings: settings.data,
    writeFailed: change.isError,
  }
}
