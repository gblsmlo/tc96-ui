import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { createOrganization } from '../../api/auth.ts'
import { HttpError } from '../../api/http.ts'
import { sessionQuery } from '../../api/session.ts'

export function useWelcome() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const session = useQuery(sessionQuery)
  const creation = useMutation({
    mutationFn: createOrganization,
    onSuccess: () => {
      queryClient.clear()
      return navigate({ to: '/overview' })
    },
  })
  const status =
    session.error instanceof HttpError ? session.error.status : undefined

  return {
    create: creation.mutate,
    creating: creation.isPending,
    error: creation.error?.message,
    hasOrganization: session.data !== undefined,
    loadFailed: session.isError && status !== 401 && status !== 403,
    loading: session.isPending,
    retry: () => session.refetch(),
    signedOut: status === 401,
  }
}
