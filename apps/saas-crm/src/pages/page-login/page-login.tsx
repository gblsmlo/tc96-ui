import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { Login1 } from '@tc96/blocks/application/auth/login/login-1'
import { signIn } from '../../api/session.ts'
import { login1PtBr } from '../../texts/login-1.ts'

export function PageLogin() {
  const navigate = useNavigate()
  const session = useMutation({
    mutationFn: signIn,
    onSuccess: () => navigate({ to: '/tasks' }),
  })

  return (
    <Login1
      {...login1PtBr}
      error={
        session.isError ? 'Não foi possível entrar. Tente de novo.' : undefined
      }
      onSubmit={(values) => session.mutate(values)}
      pending={session.isPending}
    />
  )
}
