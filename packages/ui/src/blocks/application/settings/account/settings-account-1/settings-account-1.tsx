import { CameraIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback } from '@tc96/ui/avatar'
import { Input } from '@tc96/ui/input'
import { SettingsRow } from '@tc96/ui/patterns/surfaces/settings/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/ui/patterns/surfaces/settings/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/ui/patterns/surfaces/settings/composition/settings-section/settings-section-header'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsAccount1Labels } from './labels'
import { SettingsAccount1Skeleton } from './settings-account-1-skeleton'
import type { SettingsAccount1Props } from './types'

interface AvatarUploadTriggerProps {
  initials: string
  label: string
  onClick?: () => void
}

function AvatarUploadTrigger({
  initials,
  label,
  onClick,
}: Readonly<AvatarUploadTriggerProps>) {
  return (
    <Avatar
      aria-label={label}
      className="group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background"
      onClick={onClick}
      render={<button type="button" />}
    >
      <AvatarFallback>{initials}</AvatarFallback>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-foreground/64 text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <CameraIcon aria-hidden="true" className="size-4" />
      </span>
    </Avatar>
  )
}

/**
 * Profile section: an avatar upload button and the editable fields. Composes
 * the settings pattern (`SettingsSection`, `SettingsRow`) with `Avatar` and
 * `Input`; it renders no `main` landmark. It takes prepared data, calls the
 * handlers and never fetches, filters or stores anything.
 */
export function SettingsAccount1({
  error,
  onRetry,
  pending,
  avatarInitials,
  className,
  fields,
  labels: labelsProp,
  onFieldCommit,
  onUploadAvatar,
}: Readonly<SettingsAccount1Props>) {
  const labels = { ...defaultSettingsAccount1Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAccount1Skeleton />,
  })

  return (
    <div
      className={cn('mx-auto flex w-full max-w-2xl flex-col gap-8', className)}
    >
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>{labels.profileTitle}</SettingsSectionTitle>
            <SettingsSectionDescription>
              {labels.profileDescription}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {loadState ?? (
          <>
            <SettingsRow
              description={labels.avatarDescription}
              endSlot={
                <AvatarUploadTrigger
                  initials={avatarInitials}
                  label={labels.uploadAvatar}
                  onClick={onUploadAvatar}
                />
              }
              title={labels.avatarTitle}
            />
            {fields.map((field) => (
              <SettingsRow
                description={field.description}
                endSlot={
                  <Input
                    aria-label={field.label}
                    className="w-56"
                    defaultValue={field.value}
                    onBlur={(event) =>
                      onFieldCommit?.(field.id, event.currentTarget.value)
                    }
                  />
                }
                key={field.id}
                title={field.label}
              />
            ))}
          </>
        )}
      </SettingsSection>
    </div>
  )
}
