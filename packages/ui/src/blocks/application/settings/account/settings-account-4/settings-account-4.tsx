import { useForm } from '@tanstack/react-form'
import { Button } from '@tc96/ui/button'
import { Field, FieldError } from '@tc96/ui/field'
import { Input } from '@tc96/ui/input'
import { SettingsRow } from '@tc96/ui/patterns/surfaces/settings/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/ui/patterns/surfaces/settings/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/ui/patterns/surfaces/settings/composition/settings-section/settings-section-header'
import { cn } from '@tc96/utils'
import { useState } from 'react'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsAccount4Labels } from './labels'
import { SettingsAccount4Skeleton } from './settings-account-4-skeleton'
import type { SettingsAccount4Labels, SettingsAccount4Props } from './types'

interface EmailFormProps {
  defaultEmail: string
  labels: SettingsAccount4Labels
  onSubmit?: (email: string) => void
}

function EmailForm({
  defaultEmail,
  labels,
  onSubmit,
}: Readonly<EmailFormProps>) {
  const [savedEmail, setSavedEmail] = useState(defaultEmail)
  const form = useForm({
    defaultValues: { email: defaultEmail },
    onSubmit: ({ value }) => {
      const next = value.email.trim()
      onSubmit?.(next)
      setSavedEmail(next)
      form.reset({ email: next })
    },
  })

  return (
    <form
      className="flex items-start gap-3"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        event.stopPropagation()
        form.handleSubmit()
      }}
    >
      <form.Field
        name="email"
        validators={{
          onSubmit: ({ value }) =>
            /^\S+@\S+\.\S+$/.test(value.trim())
              ? undefined
              : labels.emailInvalid,
        }}
      >
        {(field) => (
          <Field invalid={field.state.meta.errors.length > 0} name={field.name}>
            <Input
              aria-label={labels.emailLabel}
              className="w-56"
              onBlur={field.handleBlur}
              onChange={(event) =>
                field.handleChange(event.currentTarget.value)
              }
              type="email"
              value={field.state.value}
            />
            <FieldError match={field.state.meta.errors.length > 0}>
              {field.state.meta.errors.join(' ')}
            </FieldError>
          </Field>
        )}
      </form.Field>
      <form.Subscribe selector={(state) => state.values.email}>
        {(email) => (
          <Button
            disabled={email.trim() === savedEmail}
            size="sm"
            type="submit"
            variant="outline"
          >
            {labels.emailSave}
          </Button>
        )}
      </form.Subscribe>
    </form>
  )
}

/**
 * Account section: the e-mail with its own save button, the sessions count and
 * the account actions. Composes the settings pattern (`SettingsSection`,
 * `SettingsRow`) with `Input`, `Field` and `Button`; it renders no `main`
 * landmark. The e-mail form validates the address and clears its error on the
 * next valid submit. It takes prepared data, calls the handlers and never
 * fetches, filters or stores anything.
 */
export function SettingsAccount4({
  error,
  onRetry,
  pending,
  className,
  email,
  labels: labelsProp,
  onDeleteAccount,
  onEmailSubmit,
  onSignOutEverywhere,
  sessionCount,
}: Readonly<SettingsAccount4Props>) {
  const labels = { ...defaultSettingsAccount4Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAccount4Skeleton />,
  })

  return (
    <div
      className={cn('mx-auto flex w-full max-w-2xl flex-col gap-8', className)}
    >
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>{labels.accountTitle}</SettingsSectionTitle>
            <SettingsSectionDescription>
              {labels.accountDescription}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {loadState ?? (
          <>
            <SettingsRow
              description={labels.emailDescription}
              endSlot={
                <EmailForm
                  defaultEmail={email}
                  labels={labels}
                  onSubmit={onEmailSubmit}
                />
              }
              title={labels.emailTitle}
            />
            <SettingsRow
              description={labels.sessionsDescription(sessionCount)}
              endSlot={
                onSignOutEverywhere ? (
                  <Button
                    onClick={onSignOutEverywhere}
                    size="sm"
                    variant="outline"
                  >
                    {labels.signOutEverywhere}
                  </Button>
                ) : undefined
              }
              title={labels.sessionsTitle}
            />
            <SettingsRow
              description={labels.deleteAccountDescription}
              endSlot={
                onDeleteAccount ? (
                  <Button
                    onClick={onDeleteAccount}
                    size="sm"
                    variant="destructive"
                  >
                    {labels.deleteAccount}
                  </Button>
                ) : undefined
              }
              title={labels.deleteAccountTitle}
            />
          </>
        )}
      </SettingsSection>
    </div>
  )
}
