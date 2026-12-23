import { Link } from '@tanstack/react-router'
import { Login6 } from '@tc96/blocks/application/auth/login/login-6'
import { AuthMedia } from '../../shell/auth-media.tsx'
import { useLogin } from './use-login.ts'
import { loginLabels } from './vocabulary.ts'

export function PageLogin() {
  const session = useLogin()

  return (
    <Login6
      error={session.error?.message}
      forgotPasswordHref="/forgot-password"
      labels={loginLabels}
      media={<AuthMedia />}
      onSubmit={(values) => session.mutate(values)}
      pending={session.isPending}
      renderLink={(href) => <Link to={href} />}
      signupHref="/signup"
    />
  )
}
