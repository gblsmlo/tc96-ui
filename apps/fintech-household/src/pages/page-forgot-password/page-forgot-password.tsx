import { Link } from '@tanstack/react-router'
import { ForgotPassword6 } from '@tc96/blocks/application/auth/forgot-password/forgot-password-6'
import { AuthMedia } from '../../shell/auth-media.tsx'
import { useForgotPassword } from './use-forgot-password.ts'
import { forgotPassword6PtBr } from '../../texts/forgot-password-6.ts'

export function PageForgotPassword() {
  const { destination, error, pending, resend, resendIn, send } =
    useForgotPassword()

  return (
    <ForgotPassword6
      {...forgotPassword6PtBr}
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
