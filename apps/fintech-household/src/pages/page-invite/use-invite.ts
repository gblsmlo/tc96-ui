import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getRouteApi, useNavigate } from '@tanstack/react-router'
import { useMemo } from 'react'
import { acceptInvite, inviteQuery, type NewAccount } from '../../api/auth.ts'
import { HttpError } from '../../api/http.ts'
import { signOut } from '../../api/session.ts'

const route = getRouteApi('/invite/$inviteId')

export function useInvite() {
  const { inviteId } = route.useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const invite = useQuery(inviteQuery(inviteId))
  const acceptance = useMutation({
    mutationFn: (account: NewAccount) => acceptInvite(inviteId, account),
    onSuccess: () => {
      queryClient.clear()
      return navigate({ to: '/overview' })
    },
  })
  const leaving = useMutation({
    mutationFn: signOut,
    onSuccess: () => queryClient.resetQueries(),
  })
  const { error } = acceptance
  const wrongEmail = error instanceof HttpError && error.status === 422
  // A new object on each render would bring back an error the person typed over.
  const fieldErrors = useMemo(
    () => (wrongEmail ? { email: error.message } : undefined),
    [error, wrongEmail],
  )

  return {
    accept: acceptance.mutate,
    accepting: acceptance.isPending,
    error: wrongEmail ? undefined : error?.message,
    fieldErrors,
    invite: invite.data,
    loading: invite.isPending,
    notFound: invite.error instanceof HttpError && invite.error.status === 404,
    retry: () => invite.refetch(),
    signOut: () => leaving.mutate(),
    signOutError: leaving.error?.message,
    signingOut: leaving.isPending,
  }
}
