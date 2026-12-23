import { useMutation, useQueryClient } from '@tanstack/react-query'
import { getRouteApi, Link, useNavigate } from '@tanstack/react-router'
import { Login6 } from '@tc96/blocks/application/auth/login/login-6'
import { signIn } from '../../api/session.ts'

const route = getRouteApi('/login')

export function PageLogin() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { redirect = '/overview' } = route.useSearch()
  const session = useMutation({
    mutationFn: signIn,
    // What is cached may belong to another person.
    onSuccess: () => {
      queryClient.clear()
      return navigate({ href: redirect, replace: true })
    },
  })

  return (
    <Login6
      error={session.error?.message}
      forgotPasswordHref="/forgot-password"
      onSubmit={(values) => session.mutate(values)}
      pending={session.isPending}
      renderLink={(href) => <Link to={href} />}
      signupHref="/signup"
    />
  )
}
