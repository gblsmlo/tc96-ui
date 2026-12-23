import { Link } from '@tanstack/react-router'
import { Signup6 } from '@tc96/blocks/application/auth/signup/signup-6'
import { AuthMedia } from '../../shell/auth-media.tsx'
import { useSignup } from './use-signup.ts'
import { signup6PtBr } from '../../texts/signup-6.ts'

export function PageSignup() {
  const { error, fieldErrors, pending, submit } = useSignup()

  return (
    <Signup6
      {...signup6PtBr}
      error={error}
      fieldErrors={fieldErrors}
      loginHref="/login"
      media={<AuthMedia />}
      onSubmit={(values) => submit(values)}
      pending={pending}
      renderLink={(href) => <Link to={href} />}
    />
  )
}
