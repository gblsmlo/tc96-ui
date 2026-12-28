import { UsersThreeIcon } from '@phosphor-icons/react'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { visibilityIcons } from '@tc96/primitives/lib/vocabulary'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { SettingsRowActions } from '../../shared/settings-row-actions'
import { SettingsSelect } from '../../shared/settings-select'
import { defaultSettingsAgent3Labels } from './labels'
import { SettingsAgent3Skeleton } from './settings-agent-3-skeleton'
import type {
  SettingsAgent3Grant,
  SettingsAgent3GrantAction,
  SettingsAgent3Labels,
  SettingsAgent3Props,
  SettingsAgent3Visibility,
} from './types'

const visibilityIcon = {
  private: visibilityIcons.restricted,
  workspace: visibilityIcons.workspace,
} as const satisfies Record<SettingsAgent3Visibility, unknown>

/** A value that cannot be changed, in the width of the select it stands for. */
function ReadOnlyValue({ children }: Readonly<{ children: string }>) {
  return (
    <Text
      className="w-44 px-3"
      foreground="muted"
      render={<span>{children}</span>}
      size="sm"
    />
  )
}

interface GrantRowProps {
  grant: SettingsAgent3Grant
  labels: SettingsAgent3Labels
  onGrantAction?: SettingsAgent3Props['onGrantAction']
  onRoleChange?: SettingsAgent3Props['onRoleChange']
  owner: boolean
  roles: SettingsAgent3Props['roles']
}

function GrantRow({
  grant,
  labels,
  onGrantAction,
  onRoleChange,
  owner,
  roles,
}: Readonly<GrantRowProps>) {
  const roleLabel = owner
    ? labels.owner
    : (roles.find((role) => role.value === grant.role)?.label ?? grant.role)
  const menu = owner ? (
    <span aria-hidden="true" className="size-8 sm:size-7" />
  ) : (
    <SettingsRowActions
      actions={[{ destructive: true, id: 'remove', label: labels.remove }]}
      label={labels.actions(grant.name)}
      onAction={(action) =>
        onGrantAction?.(grant.id, action as SettingsAgent3GrantAction)
      }
    />
  )

  return (
    <SettingsRow
      description={
        grant.description ? (
          <span className="wrap-anywhere">{grant.description}</span>
        ) : undefined
      }
      leading={
        grant.kind === 'team' ? (
          <IconFrame size="sm">
            <UsersThreeIcon aria-hidden="true" />
          </IconFrame>
        ) : (
          <Avatar>
            <AvatarFallback>{grant.initials}</AvatarFallback>
          </Avatar>
        )
      }
      title={grant.name}
      trailing={
        <>
          {owner || !onRoleChange ? (
            <ReadOnlyValue>{roleLabel}</ReadOnlyValue>
          ) : (
            <SettingsSelect
              ariaLabel={labels.grantRole(grant.name)}
              items={roles}
              onValueChange={(role) => onRoleChange(grant.id, role)}
              value={grant.role}
            />
          )}
          {onGrantAction ? menu : null}
        </>
      }
    />
  )
}

/**
 * Access to an agent: its visibility in a select, and the people and teams it
 * is shared with, each with a role select and a row menu. Composes
 * `SettingsSection`, `SettingsRow` and `StateSurface` with `Avatar`,
 * `IconFrame` and `Select`. It takes prepared data, calls the handlers and
 * never fetches, filters or stores anything.
 */
export function SettingsAgent3({
  error,
  onRetry,
  pending,
  className,
  grants,
  labels: labelsProp,
  onAdd,
  onGrantAction,
  onRoleChange,
  onVisibilityChange,
  ownerRole = 'owner',
  roles,
  visibility,
}: Readonly<SettingsAgent3Props>) {
  const labels = { ...defaultSettingsAgent3Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsAgent3Skeleton />,
  })
  const VisibilityIcon = visibilityIcon[visibility]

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
          <SettingsRow
            description={
              visibility === 'private'
                ? labels.privateDescription
                : labels.workspaceDescription
            }
            leading={
              <IconFrame size="sm">
                <VisibilityIcon aria-hidden="true" />
              </IconFrame>
            }
            title={labels.visibility}
            trailing={
              onVisibilityChange ? (
                <SettingsSelect
                  ariaLabel={labels.visibility}
                  items={[
                    { label: labels.private, value: 'private' },
                    { label: labels.workspace, value: 'workspace' },
                  ]}
                  onValueChange={(next) =>
                    onVisibilityChange(next as SettingsAgent3Visibility)
                  }
                  value={visibility}
                />
              ) : (
                <ReadOnlyValue>{labels[visibility]}</ReadOnlyValue>
              )
            }
          />
        )}
      </SettingsSection>
      {loadState ? null : (
        <SettingsSection
          header={
            <SettingsSectionHeader
              actions={
                onAdd ? (
                  <Button onClick={onAdd} size="sm">
                    {labels.add}
                  </Button>
                ) : undefined
              }
            >
              <SettingsSectionTitle>{labels.grantsTitle}</SettingsSectionTitle>
              <SettingsSectionDescription>
                {labels.grantsDescription}
              </SettingsSectionDescription>
            </SettingsSectionHeader>
          }
        >
          {grants.length === 0 ? (
            <StateSurface
              description={labels.grantsEmptyDescription}
              kind="empty"
              title={labels.grantsEmptyTitle}
            />
          ) : (
            grants.map((grant) => (
              <GrantRow
                grant={grant}
                key={grant.id}
                labels={labels}
                onGrantAction={onGrantAction}
                onRoleChange={onRoleChange}
                owner={grant.role === ownerRole}
                roles={roles}
              />
            ))
          )}
        </SettingsSection>
      )}
    </div>
  )
}
