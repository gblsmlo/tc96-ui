import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useSession } from '../../shell/session.tsx'

export function useWorkspaces() {
  const queryClient = useQueryClient()
  const session = useSession()
  // A start day, a split or a new home changes what every other query answers.
  const invalidate = () => queryClient.invalidateQueries()
  const write = useMutation({
    mutationFn: (run: () => Promise<unknown>) => run(),
    onSuccess: invalidate,
  })

  return {
    error: write.error,
    /** For a write made inline: a refusal shows on the page. */
    change: write.mutate,
    /** For a write made in a dialog: a refusal rejects, and the dialog shows it. */
    save: async (run: () => Promise<unknown>) => {
      await run()
      await invalidate()
    },
    session,
  }
}
