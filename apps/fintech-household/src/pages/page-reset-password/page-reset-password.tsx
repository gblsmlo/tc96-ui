import { Link } from '@tanstack/react-router'
import { ResetPassword6 } from '@tc96/blocks/application/auth/reset-password/reset-password-6'
import { AuthMedia } from '../../shell/auth-media.tsx'
import { useResetPassword } from './use-reset-password.ts'
import { resetPassword6PtBr } from '../../texts/reset-password-6.ts'

export function PageResetPassword() {
  const reset = useResetPassword()

  return (
    <ResetPassword6
      {...resetPassword6PtBr}
      error={reset.error?.message}
      loginHref="/login"
      media={<AuthMedia />}
      onSubmit={({ password }) => reset.mutate(password)}
      pending={reset.isPending}
      renderLink={(href) => <Link to={href} />}
    />
  )
}
