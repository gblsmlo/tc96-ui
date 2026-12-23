import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateProfile } from '../../api/settings.ts'
import { useSession } from '../../shell/session.tsx'

export function useProfile() {
  const queryClient = useQueryClient()
  const { organization, person, today } = useSession()
  const save = useMutation({
    mutationFn: updateProfile,
    // The start day moves the month of every separate workspace, not only the current one.
    onSuccess: () => queryClient.invalidateQueries(),
  })

  return {
    error: save.error,
    family: organization.kind === 'family',
    person,
    save: save.mutate,
    today,
  }
}
