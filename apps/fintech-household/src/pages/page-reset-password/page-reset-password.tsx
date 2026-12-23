import { Link } from '@tanstack/react-router'
import { ResetPassword6 } from '@tc96/blocks/application/auth/reset-password/reset-password-6'
import { AuthMedia } from '../../shell/auth-media.tsx'
import { useResetPassword } from './use-reset-password.ts'

export function PageResetPassword() {
  const reset = useResetPassword()

  return (
    <ResetPassword6
      error={reset.error?.message}
      loginHref="/login"
      media={<AuthMedia />}
      onSubmit={({ password }) => reset.mutate(password)}
      pending={reset.isPending}
      renderLink={(href) => <Link to={href} />}
    />
  )
}
