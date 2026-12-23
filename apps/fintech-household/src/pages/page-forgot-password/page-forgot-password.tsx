import { Link } from '@tanstack/react-router'
import { ForgotPassword6 } from '@tc96/blocks/application/auth/forgot-password/forgot-password-6'
import { AuthMedia } from '../../shell/auth-media.tsx'
import { useForgotPassword } from './use-forgot-password.ts'

export function PageForgotPassword() {
  const { destination, error, pending, resend, resendIn, send } =
    useForgotPassword()

  return (
    <ForgotPassword6
      destination={destination}
      error={error}
      loginHref="/login"
      media={<AuthMedia />}
      onResend={resend}
      onSubmit={({ email }) => send(email)}
      pending={pending}
      renderLink={(href) => <Link to={href} />}
      resendIn={resendIn}
      sent={destination !== undefined}
    />
  )
}
