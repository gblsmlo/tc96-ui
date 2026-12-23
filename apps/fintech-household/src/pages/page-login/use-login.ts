import { useMutation, useQueryClient } from '@tanstack/react-query'
import { getRouteApi, useNavigate } from '@tanstack/react-router'
import { signIn } from '../../api/session.ts'

const route = getRouteApi('/login')

export function useLogin() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { redirect = '/overview' } = route.useSearch()

  return useMutation({
    mutationFn: signIn,
    // What is cached may belong to another person.
    onSuccess: () => {
      queryClient.clear()
      return navigate({ href: redirect, replace: true })
    },
  })
}
