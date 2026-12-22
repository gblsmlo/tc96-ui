'use client'

import { Button } from '@tc96/primitives/button'
import { Form } from '@tc96/primitives/form'
import { renderAnchor } from '@tc96/primitives/render-anchor'
import { type ReactElement, useMemo, useRef, useState } from 'react'
import { AuthCard } from '../../shared/auth-card'
import { AuthPasswordFeedback } from '../../shared/auth-password-feedback'
import { AuthPasswordField } from '../../shared/auth-password-field'
import { resolveAuthLabels } from '../../shared/labels'
import { defaultPasswordSuggestions } from '../../shared/password-suggestions'
import { toFormErrors } from '../../shared/to-form-errors'
import { useFocusFirstInvalid } from '../../shared/use-focus-first-invalid'
import { defaultResetPassword1Labels } from './labels'
import type { ResetPassword1Props, ResetPassword1Values } from './types'

function toResetPasswordValues(
  values: Readonly<Record<string, unknown>>,
): ResetPassword1Values {
  return { password: String(values.password ?? '') }
}

/**
 * Reset-password page: a new password with live feedback on the character types
 * still missing, a confirmation and the way back to sign in. Composed of the
 * shared `AuthCard` (Card and Alert), `AuthPasswordField`,
 * `AuthPasswordFeedback` and a Form with Buttons. The reset token stays in the
 * consumer's app: it never resets anything.
 */
export function ResetPassword1({
  error,
  fieldErrors,
  labels: labelsProp,
  loginHref,
  logo,
  onSubmit,
  passwordMinLength = 8,
  passwordSuggestions = defaultPasswordSuggestions,
  pending = false,
  renderLink = renderAnchor,
}: Readonly<ResetPassword1Props>): ReactElement {
  const labels = resolveAuthLabels(defaultResetPassword1Labels, labelsProp)
  const formRef = useRef<HTMLFormElement>(null)
  const alertRef = useRef<HTMLDivElement>(null)
  const [password, setPassword] = useState('')
  const [mismatch, setMismatch] = useState(false)
  const errors = useMemo(
    () => ({
      ...toFormErrors(fieldErrors),
      ...(mismatch ? { confirmPassword: labels.passwordMismatch } : undefined),
    }),
    [fieldErrors, labels.passwordMismatch, mismatch],
  )

  useFocusFirstInvalid({ alertRef, error, fieldErrors, formRef })

  return (
    <AuthCard
      alertRef={alertRef}
      description={labels.description}
      error={error}
      errorTitle={labels.errorTitle}
      footer={
        loginHref ? (
          <Button
            className="underline"
            render={renderLink(loginHref)}
            size="sm"
            variant="link"
          >
            {labels.backToLogin}
          </Button>
        ) : undefined
      }
      logo={logo}
      title={labels.title}
    >
      <Form
        aria-busy={pending}
        className="flex flex-col gap-4"
        errors={errors}
        onFormSubmit={(values) => {
          if (pending) return
          if (values.password !== values.confirmPassword) {
            setMismatch(true)
            return
          }
          onSubmit(toResetPasswordValues(values))
        }}
        ref={formRef}
      >
        <AuthPasswordField
          autoComplete="new-password"
          hideLabel={labels.hidePassword}
          label={labels.newPassword}
          minLength={passwordMinLength}
          name="password"
          onValueChange={(value) => {
            setPassword(value)
            setMismatch(false)
          }}
          showLabel={labels.showPassword}
        >
          <AuthPasswordFeedback
            labels={labels}
            password={password}
            suggestions={passwordSuggestions}
          />
        </AuthPasswordField>
        <AuthPasswordField
          autoComplete="new-password"
          hideLabel={labels.hidePassword}
          label={labels.confirmPassword}
          name="confirmPassword"
          onValueChange={() => setMismatch(false)}
          showLabel={labels.showPassword}
        />
        <Button className="w-full" loading={pending} type="submit">
          {labels.submit}
        </Button>
      </Form>
    </AuthCard>
  )
}
