import { CameraIcon } from '@phosphor-icons/react'
import { SettingsFields } from '@tc96/patterns/setting-surface/composition/settings-fields/settings-fields'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Textarea } from '@tc96/primitives/textarea'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsAgentOrderMenu } from '../shared/settings-agent-order-menu'
import { defaultSettingsAgent1Labels } from './labels'
import { SettingsAgent1Skeleton } from './settings-agent-1-skeleton'
import type { SettingsAgent1Props } from './types'

interface AvatarUploadTriggerProps {
  initials: string
  label: string
  onClick: () => void
  url?: string
}

function AvatarUploadTrigger({
  initials,
  label,
  onClick,
  url,
}: Readonly<AvatarUploadTriggerProps>) {
  return (
    <Avatar
      aria-label={label}
      className="group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background"
      onClick={onClick}
      render={<button type="button" />}
      size="lg"
    >
      {url ? <AvatarImage alt="" src={url} /> : null}
      <AvatarFallback>{initials}</AvatarFallback>
      <span
        aria-hidden="true"
        className="absolute inset-0 z-20 flex items-center justify-center bg-foreground/64 text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <CameraIcon aria-hidden="true" className="size-4" />
      </span>
    </Avatar>
  )
}

/**
 * Identity of an agent: an avatar upload button, the name and the description,
 * and the conversation starters in order, each with a row menu that edits,
 * moves or removes it. Composes `SettingsSection`, `SettingsFields`,
 * `SettingsRow` and `StateSurface` with `Avatar` and `Textarea`. It takes
 * prepared data, calls the handlers and never fetches, filters or stores
 * anything.
 */
export function SettingsAgent1({
  error,
  onRetry,
  pending,
  avatarInitials,
  avatarUrl,
  className,
  description,
  labels: labelsProp,
  name,
  onDescriptionCommit,
  onNameCommit,
  onStarterAction,
  onStarterCreate,
  onUploadAvatar,
  starters,
}: Readonly<SettingsAgent1Props>) {
  const labels = { ...defaultSettingsAgent1Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAgent1Skeleton avatar={Boolean(onUploadAvatar)} />,
  })
  const schema = {
    defaults: { name },
    fields: [
      { control: 'slot', id: 'avatar' },
      {
        control: 'input',
        description: labels.nameDescription,
        id: 'name',
        title: labels.nameTitle,
      },
      { control: 'slot', id: 'description' },
    ],
  } as const

  return (
    <div className={cn('flex w-full flex-col gap-8', className)}>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
            <SettingsSectionDescription>
              {labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {loadState ?? (
          <SettingsFields
            disabled={!onNameCommit}
            onValueChange={(next) => onNameCommit?.(next.name)}
            schema={schema}
            slots={{
              avatar: onUploadAvatar ? (
                <SettingsRow
                  description={labels.avatarDescription}
                  title={labels.avatarTitle}
                  trailing={
                    <AvatarUploadTrigger
                      initials={avatarInitials}
                      label={labels.uploadAvatar}
                      onClick={onUploadAvatar}
                      url={avatarUrl}
                    />
                  }
                />
              ) : null,
              description: (
                <SettingsRow
                  description={labels.descriptionDescription}
                  title={labels.descriptionTitle}
                  trailing={
                    <Textarea
                      aria-label={labels.descriptionTitle}
                      className="w-56 sm:w-80"
                      defaultValue={description}
                      key={description}
                      onBlur={(event) => {
                        const next = event.currentTarget.value
                        if (next !== description) onDescriptionCommit?.(next)
                      }}
                      readOnly={!onDescriptionCommit}
                    />
                  }
                />
              ),
            }}
            value={schema.defaults}
          />
        )}
      </SettingsSection>
      {loadState ? null : (
        <SettingsSection
          header={
            <SettingsSectionHeader
              actions={
                onStarterCreate ? (
                  <Button onClick={onStarterCreate} size="sm">
                    {labels.addStarter}
                  </Button>
                ) : undefined
              }
            >
              <SettingsSectionTitle>
                {labels.startersTitle}
              </SettingsSectionTitle>
              <SettingsSectionDescription>
                {labels.startersDescription}
              </SettingsSectionDescription>
            </SettingsSectionHeader>
          }
        >
          {starters.length === 0 ? (
            <StateSurface
              description={labels.startersEmptyDescription}
              kind="empty"
              title={labels.startersEmptyTitle}
            />
          ) : (
            starters.map((starter, index) => (
              <SettingsRow
                key={starter.id}
                title={starter.text}
                trailing={
                  onStarterAction ? (
                    <SettingsAgentOrderMenu
                      first={index === 0}
                      label={labels.starterActions(starter.text)}
                      labels={{
                        edit: labels.editStarter,
                        moveDown: labels.moveStarterDown,
                        moveUp: labels.moveStarterUp,
                        remove: labels.removeStarter,
                      }}
                      last={index === starters.length - 1}
                      onAction={(action) => onStarterAction(starter.id, action)}
                    />
                  ) : undefined
                }
              />
            ))
          )}
        </SettingsSection>
      )}
    </div>
  )
}
