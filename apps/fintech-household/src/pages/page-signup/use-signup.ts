import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { useMemo } from 'react'
import { signUp } from '../../api/auth.ts'
import { HttpError } from '../../api/http.ts'

export function useSignup() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const account = useMutation({
    mutationFn: signUp,
    onSuccess: () => {
      queryClient.clear()
      return navigate({ to: '/welcome' })
    },
  })
  const { error } = account
  const taken = error instanceof HttpError && error.status === 409
  // A new object on each render would bring back an error the person typed over.
  const fieldErrors = useMemo(
    () => (taken ? { email: error.message } : undefined),
    [error, taken],
  )

  return {
    error: taken ? undefined : error?.message,
    fieldErrors,
    pending: account.isPending,
    submit: account.mutate,
  }
}
